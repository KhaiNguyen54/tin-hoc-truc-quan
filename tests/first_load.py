"""Compare fresh mobile visits to two local builds under identical conditions.
This records when each example is ready, not a field measurement of Web Vitals.
"""
import argparse
import gzip
import json
import mimetypes
from collections import defaultdict
from functools import lru_cache
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from statistics import median
from threading import Thread
from urllib.parse import unquote, urlsplit

from playwright.sync_api import sync_playwright

targets = ['bai-616','bai-17','phong-toan','chuyen-de-nlp/bai-673','phong-ai']
parser = argparse.ArgumentParser()
parser.add_argument('--baseline', type=Path, help='public directory of the previous build')
parser.add_argument('--current', type=Path, default=Path('public'))
parser.add_argument('--repeats', type=int, default=7)
scope = parser.add_mutually_exclusive_group()
scope.add_argument('--include-home', action='store_true', help='Also time a visit to the root without a hash')
scope.add_argument('--route', choices=['home', *targets], help='Repeat only one of the supported visits')
parser.add_argument('--timings', action='store_true', help='Include resource start and response times in ms')
args = parser.parse_args()
roots = {'after': args.current.resolve()}
if args.baseline:
    roots = {'before': args.baseline.resolve(), **roots}
for root in roots.values():
    if not (root / 'index.html').is_file():
        parser.error(f'Missing index.html in {root}')
if args.repeats < 1:
    parser.error('Specify at least one visit')


@lru_cache(maxsize=256)
def asset(path):
    data = path.read_bytes()
    encoded = path.suffix in ('.html', '.js', '.css', '.wasm')
    return (gzip.compress(data, compresslevel=6, mtime=0) if encoded else data, encoded)


class Server(BaseHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'

    def log_message(self, *args):
        pass

    def do_GET(self):
        version, _, name = unquote(urlsplit(self.path).path).lstrip('/').partition('/')
        root = roots.get(version)
        if root is None:
            return self.send_error(404)
        path = (root / (name or 'index.html')).resolve()
        if root not in path.parents or not path.is_file():
            return self.send_error(404)
        data, encoded = asset(path)
        self.send_response(200)
        self.send_header('Content-Type', mimetypes.guess_type(path.name)[0] or 'application/octet-stream')
        self.send_header('Content-Length', str(len(data)))
        if encoded:
            self.send_header('Content-Encoding', 'gzip')
        self.end_headers()
        self.wfile.write(data)


# Install the same observer before either book starts. A room is ready when
# its own canvas appears. A lesson must also have its step counter.
watch = """{
  window.shifts=0
  new PerformanceObserver(batch=>{
    for(const e of batch.getEntries())if(!e.hadRecentInput)window.shifts+=e.value
  }).observe({type:'layout-shift',buffered:true})
  function check(){
    const canvas=document.querySelector('#graphic canvas')
    const lab=document.querySelector('#alSurface canvas')
    const room=document.querySelector('#mathChart')
    const home=document.querySelector('#startBook:not([hidden]) #beginBook')
    if(home?.offsetWidth||lab||room||(canvas?.width&&document.querySelector('#counter').textContent))
      requestAnimationFrame(()=>window.readyAt=performance.now())
    else requestAnimationFrame(check)
  }
  requestAnimationFrame(check)
}"""


def visit(browser, url, slug):
    with browser.new_context(viewport={'width':390,'height':844}, has_touch=True,
                             is_mobile=True, reduced_motion='reduce', service_workers='block') as ctx:
        page = ctx.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('response', lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
        cdp = ctx.new_cdp_session(page)
        cdp.send('Network.enable')
        cdp.send('Network.emulateNetworkConditions', dict(offline=False, latency=140,
                 downloadThroughput=400000, uploadThroughput=400000))
        page.add_init_script(watch)
        page.goto(url if slug=='home' else url+'#'+slug, wait_until='domcontentloaded')
        page.wait_for_function('!!window.readyAt')
        page.evaluate('document.fonts.ready')
        page.wait_for_load_state('load')
        page.wait_for_timeout(150)  # Flush shift reports from the last layout.
        result = page.evaluate("""timings=>{
          const items=['navigation','resource'].flatMap(type=>performance.getEntriesByType(type))
                      .filter(entry=>entry.name.startsWith('http'))
          const result={ready_ms:Math.round(readyAt),shift:+shifts.toFixed(4),
              bytes:items.reduce((n,e)=>n+e.encodedBodySize,0),
              assets:items.map(e=>[e.name.split('/').at(-1),e.encodedBodySize])}
          // Read the existing timeline only after observing readiness.
          if(timings)result.timings_ms=items.map(e=>({
              asset:e.name.split('/').at(-1),start:Math.round(e.startTime),
              responseStart:Math.round(e.responseStart),responseEnd:Math.round(e.responseEnd)
          }))
          return result
        }""", args.timings)
        assert not errors, errors
        assert all(size>0 for _,size in result['assets']), result
        if slug in ('bai-616','phong-toan'):
            assert not any(name.startswith('three-') for name,_ in result['assets']),result
        return result


measurements = defaultdict(list)
routes = [args.route] if args.route else targets
if args.include_home:
    routes = ['home', *routes]
with ThreadingHTTPServer(('127.0.0.1',0), Server) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    base = 'http://127.0.0.1:' + str(server.server_port) + '/'
    with pw.chromium.launch(executable_path='/usr/bin/chromium',
                            args=['--no-sandbox','--disable-webgl']) as browser:
        print('Chromium',browser.version,'390x844, CPU, 3.2 Mbps, 140 ms, gzip 6',flush=True)
        for i in range(args.repeats):
            for route in routes:
                # Reverse the order on alternating passes to limit warm-up bias.
                for key in (reversed(roots) if i%2 else roots):
                    row = visit(browser, base + key + '/', route)
                    measurements[key,route].append(row)
                    print(key,route,i+1,json.dumps(row),flush=True)
    server.shutdown()
for (version,route), rows in measurements.items():
    print('MEDIAN',version,route,json.dumps({k:median(row[k] for row in rows)
                                           for k in ('ready_ms','shift','bytes')}))
