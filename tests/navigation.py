from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
 page=b.new_page(viewport=dict(width=1280,height=800))
 page.set_default_timeout(6000);errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(os.environ.get('BOOK_URL','http://127.0.0.1:3000/'))
 ev=page.evaluate
 c=page.click
 c('#sampleLesson')
 page.wait_for_function("!!L && index===17 && !!studio")
 assert ev('!!studio.renderer')
 assert ev('index')==17
 c('#next');assert ev('pos')==1
 c('#play');page.wait_for_timeout(400);c('#play');c('#more');c('.readingbar button:nth-child(2)');c('.reading article .primary');c('.trace:last-child')
 assert ev('frames.at(-1).stats.at(-1)')=='Đổi chỗ 4'
 c('#zoom');c('#plus');c('#homeView');c('#zoom');page.wait_for_timeout(80)
 c('#menu');c('.subjects button:nth-of-type(6)');page.select_option('.groupSelect','3')
 page.fill('.search','random forest');c('.lessons button');page.wait_for_timeout(900)
 assert ev('index')==68
 c('#forward');page.wait_for_timeout(850);assert ev('index')==69
 page.reload();page.wait_for_function('!!L && index===69');assert ev('index')==69
 c('#prev');page.wait_for_timeout(850)
 page.set_viewport_size(dict(width=390,height=844))
 c('#jump');c('#zoom');c('#plus');c('#homeView');c('#zoom');page.wait_for_timeout(60)
 c('#menu');page.fill('.search','huber');c('.lessons button')
 page.wait_for_function('index===56')
 assert not errors,errors
 print('result',errors,'lessons',ev('total'))
