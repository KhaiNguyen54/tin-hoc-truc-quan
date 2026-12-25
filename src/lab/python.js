// A numeric subset of Python for tracing, not a JS or Python runtime.
// Names are resolved only in Maps. No object access, imports, host calls or code generation.
const VM_LIMITS={source:6000,lines:110,steps:1200,work:65000,items:32,cells:144,depth:16}
class LabError extends Error {
 constructor(message,line){super(line==null?message:'Dòng '+(line+1)+'. '+message);this.line=line}
}
function fail(message,line){throw new LabError(message,line)}
const isList=Array.isArray
const infinity=n=>n===Infinity||n===-Infinity
const showNum=n=>infinity(n)?(n<0?'−∞':'∞'):Object.is(n,-0)?'0':typeof n==='number'&&n!==0&&Math.abs(n)<.0001?n.toExponential(2):String(+n.toFixed(5))
const short=(s,n=90)=>s.length>n?s.slice(0,n-1)+'…':s
function repr(v){
 if(v===null)return 'None'
 if(isList(v))return '['+v.map(repr).join(', ')+']'
 return typeof v==='number'?showNum(v):typeof v==='boolean'?v?'True':'False':String(v)
}
function readProgram(input){
 const src=input.replace(/\r\n?/g,'\n').trimEnd()
 if(!src.trim())fail('Hãy nhập mã Python trước khi mô phỏng.')
 if(src.length>VM_LIMITS.source)fail('Mã vượt 6.000 ký tự. Hãy chọn phần thuật toán cần quan sát.')
 const code=src.split('\n').map(x=>x.replace(/\t/g,'    '))
 if(code.length>VM_LIMITS.lines)fail('Giới hạn 110 dòng mỗi chương trình.')
 const statements=[]
 // Tokenize complete lines, ignoring comments. A quoted string can only label output.
 const token=/\s+|#[^\n]*|(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|[\p{L}_][\p{L}\p{N}_]*|"[^"\n]*"|'[^'\n]*'|<<=?|>>=?|[&^|]=?|~|\/\/=|\*\*=|==|!=|<=|>=|\+=|-=|\*=|\/=|%=|\*\*|\/\/|[-+*\/%<>=:,.()[\]]/uy
 const identifier=/^[\p{L}][\p{L}\p{N}_]*$/u
 let total=0
 code.forEach((raw,line)=>{
  const error=m=>fail(m,line)
  if(raw.length>300)error('Hãy tách dòng dài thành nhiều phép tính.')
  const t=[]
  for(let at=0;at<raw.length;){
   token.lastIndex=at
   const tok=token.exec(raw)?.[0]
   if(!tok)error('Ký hiệu chưa hỗ trợ “'+raw[at]+'”.')
   if(tok[0]==='#')break
   at+=tok.length
   if(!tok.trim())continue
   if(tok.length>100||++total>2000)error('Biểu thức quá dài.')
   if(tok==='in'&&t.at(-1)==='not')t[t.length-1]='not in'
   else if(tok==='not'&&t.at(-1)==='is')t[t.length-1]='is not'
   else t.push(tok)
  }
  if(!t.length)return
  const indent=raw.length-raw.trimStart().length
  if(indent>64)error('Thụt dòng quá sâu.')
  let at=0,depth=0
  const is=v=>t[at]===v,take=v=>is(v)?(at++,true):false
  const need=v=>{if(!take(v))error('Cần “'+v+'” ở đây.')}
  function name(){
   const s=t[at++]
   if(!s||s!=='_'&&!identifier.test(s)||s.length>48)error('Cần tên biến đơn giản, bắt đầu bằng chữ cái.')
   return s
  }
  function targets(){
   const ids=[name()]
   while(take(','))ids.push(name())
   return ids
  }
  function list(close,comprehension=false){
   const args=[]
   while(!take(close)){
    args.push(expr())
    if(comprehension&&args.length===1&&take('for')){
     const ids=targets();need('in')
     const src=expr(1),cond=take('if')?expr(1):null
     args[0]={type:'comprehension',ids,src,cond,body:args[0]}
     need(close);break
    }
    if(!take(',')){need(close);break}
   }
   return args
  }
  // Binding powers from Python, right-associative exponentiation and chained comparisons.
  const prec=new Map([['or',1],['and',2],...['<','<=','>','>=','==','!=','in','not in','is','is not'].map(k=>[k,4]),
   ['|',5],['^',6],['&',7],['<<',8],['>>',8],['+',9],['-',9],['*',10],['/',10],['//',10],['%',10],['**',12]])
  function expr(min=0){
   if(++depth>30)error('Quá nhiều dấu ngoặc lồng nhau.')
   let a,s=t[at]
   if(s==null)error('Biểu thức chưa hoàn chỉnh.')
   if(take('(')){a=tuple();need(')')}
   else if(take('[')){
    const args=list(']',true)
    a=args[0]?.type==='comprehension'?args[0]:{type:'list',args}
   }
   else if(take('not')||take('-')||take('+')||take('~'))a={type:'unary',op:s,v:expr(s==='not'?3:11)}
   else if(take('True')||take('False')||take('None'))a={type:'literal',value:s==='None'?null:s==='True'}
   else if(/^['"]/.test(s)){a={type:'label',value:s.slice(1,-1)};at++}
   else if(/^[.\d]/.test(s)){a={type:'literal',value:Number(s)};at++}
   else {
    const id=name()
    if(id==='f'&&/^['"]/.test(t[at]))a={type:'format',value:t[at++].slice(1,-1)}
    else a=take('(')?{type:'call',id,args:list(')',true)}:{type:'var',id}
   }
   while(is('[')||is('.')){
    if(take('.')){
     const id=name()
     if(!['append','pop','insert','reverse','count','index','copy','extend','sort'].includes(id))error('Chỉ hỗ trợ một số thao tác trên danh sách số.')
     need('(');a={type:'method',obj:a,id,args:list(')')}
    }else{
     need('[')
     const key=is(':')?null:expr()
     if(take(':')){
      const hi=is(']')||is(':')?null:expr(),step=take(':')&&!is(']')?expr():null
      a={type:'slice',obj:a,key,hi,step}
     }else a={type:'index',obj:a,key}
     need(']')
    }
   }
   while((prec.get(t[at])||0)>min){
    const op=t[at++],p=prec.get(op)
    if(p===4){
     const args=[a,expr(4)],ops=[op]
     while(prec.get(t[at])===4){ops.push(t[at++]);args.push(expr(4))}
     a={type:'compare',ops,args}
    }else a={type:'binary',left:a,op,right:expr(op==='**'?11:p)}
   }
   if(!min&&take('if')){
    const cond=expr(1);need('else');a={type:'choice',cond,yes:a,no:expr()}
   }
   depth--;return a
  }
  function tuple(){
   const a=expr()
   if(!take(','))return a
   const args=[a]
   do{args.push(expr())}while(take(','))
   return {type:'tuple',args}
  }
  const type=t[0],st={line,indent,type}
  if(['if','elif','else','while','for','def'].includes(type)){
   at++
   if(type==='def'){
    st.id=name();need('(');st.args=[]
    if(!is(')'))do{st.args.push(name())}while(take(','))
    need(')')
    if(new Set(st.args).size!==st.args.length)error('Tên tham số bị trùng.')
   }else if(type==='for'){
    st.ids=targets();need('in');st.value=expr()
   }else if(type!=='else')st.value=expr()
   need(':');st.block=[]
  }else if(['return','break','continue','pass'].includes(type)){
   at++
   if(type==='return'&&at<t.length)st.value=tuple()
  }else{
   if(['import','from','class','with','try','raise','global','nonlocal','del','assert','lambda'].includes(type))error('Không hỗ trợ “'+type+'”. Chỉ dùng phép tính, danh sách, vòng lặp và hàm số.')
   const a=tuple()
   if(['=','+=','-=','*=','/=','//=','%=','**=','|=','&=','^=','<<=','>>='].includes(t[at])){
    st.type='assign';st.targets=[a];st.op=t[at++];st.value=tuple()
    while(st.op==='='&&take('=')){st.targets.push(st.value);st.value=tuple()}
    for(const dest of st.targets)for(const x of dest.type==='tuple'?dest.args:[dest]){
     if(!['var','index','slice'].includes(x.type)||dest.type==='tuple'&&st.op!=='=')error('Vế trái cần là biến hoặc phần tử của danh sách.')
    }
   }else {st.type='expr';st.value=a}
  }
  if(at!==t.length)error('Chưa hiểu “'+t[at]+'”. Mỗi dòng chỉ viết một lệnh, thụt dòng cho thân vòng lặp.')
  statements.push(st)
 })
 let cursor=0
 function block(indent,inFn=false,inLoop=false){
  const result=[]
  while(cursor<statements.length){
   const st=statements[cursor]
   if(st.indent<indent)break
   if(st.indent>indent)fail('Mức thụt dòng chưa khớp với khối phía trên.',st.line)
   cursor++
   if(st.type==='def'&&indent)fail('Đặt hàm ở đầu chương trình, ngoài các khối khác.',st.line)
   if(st.type==='return'&&!inFn)fail('return cần nằm trong một hàm.',st.line)
   if(['break','continue'].includes(st.type)&&!inLoop)fail('Lệnh này cần nằm trong vòng lặp.',st.line)
   if(st.block){
    const next=statements[cursor]
    if(!next||next.indent<=indent)fail('Cần một khối thụt dòng bên dưới.',st.line)
    st.block=block(next.indent,inFn||st.type==='def',inLoop||st.type==='for'||st.type==='while')
   }
   if(['elif','else'].includes(st.type)){
    const prev=result.at(-1)
    if(typeIsLoop(prev)&&st.type==='else'&&!prev.otherwise)prev.otherwise=st
    else if(prev?.type==='if'&&prev.branches.at(-1)?.type!=='else')prev.branches.push(st)
    else fail('Cần if hoặc vòng lặp cùng mức thụt dòng trước lệnh này.',st.line)
   }else{
    if(st.type==='if')st.branches=[]
    result.push(st)
   }
  }
  return result
 }
 function typeIsLoop(st){return st?.type==='for'||st?.type==='while'}
 return {code,body:block(0)}
}

function execute(input){
 const {code,body}=readProgram(input)
 const globals=new Map(),functions=new Map(),frames=[],fields=[],stdout=[]
 let env=globals,line=0,fuel=VM_LIMITS.work,depth=0
 let accessed=new Map(),evidence=[]
 const error=m=>fail(m,line)
 function work(n=1){
  fuel-=n
  if(fuel<0)error('Vượt giới hạn tính toán. Hãy giảm dữ liệu hoặc kiểm tra điều kiện lặp.')
 }
 function number(x){
  if(typeof x==='boolean')return +x
  if(typeof x!=='number'||!Number.isFinite(x)||Math.abs(x)>1e12)error('Cần số hữu hạn có trị tuyệt đối không quá 10¹².')
  return x
 }
 function comparable(x){return infinity(x)?x:number(x)}
 function integer(x){
  if(!Number.isSafeInteger(x))error('Cần số nguyên cho chỉ số hoặc giới hạn vòng lặp.')
  return x
 }
 function array(x){if(!isList(x))error('Cần một danh sách số.');return x}
 function truth(x){return isList(x)?!!x.length:!!x}
 function check(x,level=0){
  if(x===null||typeof x==='boolean')return 1
  if(!isList(x)){comparable(x);return 1}
  if(level>=2||x.length>VM_LIMITS.items)error('Chỉ dùng danh sách tối đa 32 phần tử, sâu không quá hai chiều.')
  let count=1
  for(const y of x){count+=check(y,level+1);if(count>VM_LIMITS.cells)error('Ma trận mẫu quá lớn. Hãy giảm số hàng hoặc cột.')}
  return count
 }
 const compact=x=>short(repr(x),52)
 function snapshot(){
  const vars=Object.create(null),focus=Object.create(null)
  let total=0
  for(const scope of env===globals?[env]:[globals,env]){
   for(const [key,v] of scope){
    if((total+=check(v))>400)error('Có quá nhiều giá trị để vẽ. Hãy giảm kích thước đầu vào.')
    vars[key]=isList(v)?v.map(t=>isList(t)?t.slice():t):v
    if(isList(v)){
     const cells=[]
     for(let i=0;i<v.length;i++){
      if(isList(v[i])){
       for(const j of accessed.get(v[i])||[])cells.push([i,j])
      }else if(accessed.get(v)?.has(i))cells.push(i)
     }
     focus[key]=cells
    }
   }
  }
  return {vars,focus}
 }
 function step(msg,why='',key=''){
  if(frames.length>=VM_LIMITS.steps)error('Quá 1.200 bước. Hãy thử dãy ngắn hơn hoặc kiểm tra vòng lặp.')
  const {vars,focus}=snapshot()
  const refs=[...new Set(evidence)].slice(-5).join(' · ')
  frames.push({line,msg:short(msg,225),why:short([why,refs].filter(Boolean).join(' '),400),
   stats:['Dòng '+(line+1),'Biến '+Object.keys(vars).length,...(depth?['Mức gọi '+depth]:[])],
   state:{vars,focus,key,outputs:stdout.length}})
  accessed=new Map();evidence=[]
 }
 function touch(a,i){
  if(!accessed.has(a))accessed.set(a,new Set())
  accessed.get(a).add(i)
 }
 function lookup(id){
  if(env.has(id))return env.get(id)
  if(globals.has(id))return globals.get(id)
  error('Chưa gán giá trị cho '+id+'. Hãy nhập số hoặc danh sách mẫu trước khi dùng.')
 }
 function assign(id,value){
  check(value)
  if(env.size>=36&&!env.has(id))error('Tối đa 36 biến trên một phạm vi.')
  env.set(id,value)
 }
 function unpack(ids,value){
  if(ids.length===1)assign(ids[0],value)
  else{
   if(array(value).length!==ids.length)error('Số biến không khớp với số phần tử cần tách.')
   ids.forEach((key,i)=>assign(key,value[i]))
  }
 }
 function idx(a,i){
  integer(i);if(i<0)i+=a.length
  if(i<0||i>=a.length)error('Chỉ số ngoài danh sách dài '+a.length+'. Vị trí đầu tiên được đánh số 0.')
  return i
 }
 function calc(op,l,r){
  if(op==='+'&&isList(l)&&isList(r)){
   const v=l.concat(r);check(v);return v
  }
  if(op==='*'&&(isList(l)||isList(r))){
   const a=isList(l)?l:r,n=integer(isList(l)?r:l)
   if(n>32||n*a.length>32)error('Kết quả vượt 32 phần tử.')
   const v=Array.from({length:Math.max(0,n)},()=>a).flat()
   check(v);return v
  }
  // JS bit operators narrow to int32. Preserve Python integer semantics up
  // to the numeric limit, bounding shifts before allocating the result.
  if(['&','|','^','<<','>>'].includes(op)){
   const a=BigInt(integer(l)),b=BigInt(integer(r))
   if((op==='<<'||op==='>>')&&(b<0||b>48))error('Dịch từ 0 đến 48 bit trong mỗi phép tính.')
   return number(Number(op==='&'?a&b:op==='|'?a|b:op==='^'?a^b:op==='<<'?a<<b:a>>b))
  }
  if((infinity(l)||infinity(r))&&['+','-','*','/'].includes(op)){
   comparable(l);comparable(r)
   if(op==='/'&&!r)error('Không thể chia cho 0.')
   return comparable(op==='+'?l+r:op==='-'?l-r:op==='*'?l*r:l/r)
  }
  l=number(l);r=number(r)
  if(['/','//','%'].includes(op)&&r===0)error('Không thể chia cho 0.')
  switch(op){
   case '+':return number(l+r)
   case '-':return number(l-r)
   case '*':return number(l*r)
   case '/':return number(l/r)
   case '//':return number(Math.floor(l/r))
   case '%':return number(l-Math.floor(l/r)*r)
   case '**':return number(l**r)
   default:error('Phép tính chưa được hỗ trợ.')
  }
 }
 function same(a,b){
  if(isList(a)||isList(b))return isList(a)&&isList(b)&&a.length===b.length&&a.every((x,i)=>same(x,b[i]))
  return a===null||b===null?a===b:+a===+b
 }
 function compare(op,l,r){
  if(op==='in'||op==='not in')return array(r).some(v=>same(v,l))===(op==='in')
  if(op==='is'||op==='is not'){
   if(r!==null&&typeof r!=='boolean')error('Dùng == để so sánh số và danh sách.')
   return (l===r)===(op==='is')
  }
  if(op==='==')return same(l,r)
  if(op==='!=')return !same(l,r)
  l=comparable(l);r=comparable(r)
  return op==='<'?l<r:op==='<='?l<=r:op==='>'?l>r:l>=r
 }
 function arity(id,args,lo,hi=lo){
  if(args.length<lo||args.length>hi)error(id+' cần '+lo+(lo!==hi?'–'+hi:'')+' đối số.')
 }
 function call(id,args){
  if(functions.has(id)){
   if(depth>=VM_LIMITS.depth)error('Sâu quá 16 lần gọi. Kiểm tra điều kiện dừng của hàm.')
   const f=functions.get(id)
   arity(id,args,f.args.length)
   const saved={env,line,accessed,evidence};depth++;env=new Map()
   f.args.forEach((k,i)=>assign(k,args[i]))
   line=f.line;step('Gọi '+id+' với '+f.args.map((s,i)=>s+' = '+compact(args[i])).join(', ')+'.')
   const result=runBlock(f.block)
   depth--;env=saved.env;line=saved.line;accessed=saved.accessed;evidence=saved.evidence
   return result?.type==='return'?result.value:null
  }
  if(id==='print'){
   const out=short(args.map(x=>typeof x==='string'?x:repr(x)).join(' '),220)
   stdout.push(out)
   return null
  }
  const x=args[0]
  switch(id){
   case 'len':arity(id,args,1);return array(x).length
   case 'abs':arity(id,args,1);return Math.abs(number(x))
   case 'int':arity(id,args,1);return Math.trunc(number(x))
   case 'float':arity(id,args,1);return number(x)
   case 'bool':arity(id,args,1);return truth(x)
   case 'min': case 'max': case 'sum':{
    arity(id,args,1,id==='sum'?1:32)
    const a=(args.length===1?array(x):args).map(comparable)
    if(id==='sum')return number(a.reduce((s,v)=>s+v,0))
    if(!a.length)error('Không thể tìm cực trị trên dãy rỗng.')
    return id==='min'?Math.min(...a):Math.max(...a)
   }
   case 'list':arity(id,args,0,1);return args.length?array(x).slice():[]
   case 'sorted':arity(id,args,1);return array(x).map(number).sort((a,b)=>a-b)
   case 'reversed':arity(id,args,1);return array(x).slice().reverse()
   case 'enumerate':{
    arity(id,args,1,2)
    const start=integer(args.length>1?args[1]:0)
    const out=array(x).map((v,i)=>[start+i,v])
    check(out);return out
   }
   case 'zip':{
    arity(id,args,1,8)
    const n=Math.min(...args.map(v=>array(v).length))
    if(n>32)error('Chỉ ghép tối đa 32 hàng.')
    const out=Array.from({length:n},(_,i)=>args.map(v=>v[i]))
    check(out);return out
   }
   case 'range':{
    arity(id,args,1,3)
    const a=args.length===1?0:integer(x),b=integer(args[args.length===1?0:1]),s=integer(args[2]??1)
    if(!s)error('Bước nhảy của range phải khác 0.')
    const n=Math.max(0,Math.ceil((b-a)/s))
    if(n>1024)error('Chỉ duyệt tối đa 1.024 lượt mỗi range.')
    return Array.from({length:n},(_,i)=>a+s*i)
   }
   default:error('Không hỗ trợ lời gọi '+id+'(). Hãy viết phép tính trực tiếp hoặc định nghĩa hàm bằng def.')
  }
 }
 function sliceOf(a){
  const items=array(expression(a.obj)),n=items.length
  const first=a.key?integer(expression(a.key)):null,last=a.hi?integer(expression(a.hi)):null
  const s=a.step?integer(expression(a.step)):1
  if(!s)error('Bước nhảy khi cắt dãy phải khác 0.')
  function bound(i,def){
   if(i===null)return def
   if(i<0)i+=n
   return Math.min(s>0?n:n-1,Math.max(s>0?0:-1,i))
  }
  const start=bound(first,s>0?0:n-1),end=bound(last,s>0?n:-1),indices=[]
  for(let i=start;s>0?i<end:i>end;i+=s){indices.push(i);touch(items,i)}
  return {name:(a.obj.id||'Dãy')+'['+start+':'+(last??'')+(s===1?'':':'+s)+']',
   get:()=>indices.map(i=>items[i]),
   set:v=>{
    const data=array(v).slice()
    if(s===1)items.splice(start,indices.length,...data)
    else{
     if(data.length!==indices.length)error('Lát cắt có bước nhảy cần đúng '+indices.length+' phần tử.')
     indices.forEach((j,i)=>items[j]=data[i])
    }
    check(items)
   }}
 }
 // A comprehension has its own scope. Retain the source and partial results in
 // the timeline, including iterations rejected by the filter.
 function comprehension(a){
  const input=array(expression(a.src)),outer=env,result=[]
  if(input.length>32)error('Hãy dùng tối đa 32 phần tử trong biểu thức tạo dãy.')
  env=new Map(outer)
  if(a.src.type!=='var')env.set('Dãy vào',input)
  env.set('Dãy tạo',result)
  for(let i=0;i<input.length;i++){
   work();unpack(a.ids,input[i]);touch(input,i)
   const ok=!a.cond||truth(expression(a.cond))
   const msg='Lượt '+(i+1)+' · '+a.ids.join(', ')+' = '+compact(input[i])+'. '
   if(ok){
    const value=expression(a.body)
    result.push(value);check(result);touch(result,result.length-1)
    step(msg+'Thêm '+compact(value)+' vào dãy kết quả.','','Dãy tạo')
   }else step(msg+'Không thỏa điều kiện, bỏ qua.')
  }
  env=outer
  return result
 }
 function printArg(a){
  if(a.type==='label')return a.value
  if(a.type!=='format')return expression(a)
  const text=a.value.replace(/\{([\p{L}_][\p{L}\p{N}_]*)\}/gu,(_,id)=>repr(lookup(id)))
  if(/[{}]/.test(text))error('Trong chuỗi f, chỉ đặt tên biến trong dấu ngoặc nhọn.')
  return text
 }
 function method(a,id,args){
  array(a)
  const x=args[0]
  let result=null
  switch(id){
   case 'append':arity(id,args,1);a.push(x);touch(a,a.length-1);break
   case 'insert':arity(id,args,2);a.splice(integer(x),0,args[1]);break
   case 'extend':arity(id,args,1);a.push(...array(x));break
   case 'copy':arity(id,args,0);return a.slice()
   case 'pop':arity(id,args,0,1);result=a.splice(idx(a,args.length?x:-1),1)[0];break
   case 'reverse':arity(id,args,0);a.reverse();break
   case 'sort':arity(id,args,0);a.forEach(number);a.sort((x,y)=>x-y);break
   case 'count':arity(id,args,1);return a.filter(v=>same(x,v)).length
   case 'index':{
    arity(id,args,1)
    const k=a.findIndex(v=>same(x,v))
    if(k<0)error('Không tìm thấy phần tử trong danh sách.')
    return k
   }
  }
  check(a)
  return result
 }
 function expression(a){
  work()
  switch(a.type){
   case 'literal':return a.value===null?null:typeof a.value==='boolean'?a.value:number(a.value)
   case 'label':case 'format':error('Chuỗi chữ chỉ dùng làm nhãn trong print().');break
   case 'comprehension':return comprehension(a)
   case 'var':{
    const v=lookup(a.id)
    if(!isList(v))evidence.push(a.id+' = '+repr(v))
    return v
   }
   case 'tuple':case 'list':{
    const value=a.args.map(expression);check(value);return value
   }
   case 'unary':{
    const v=expression(a.v)
    if(a.op==='~')return number(Number(~BigInt(integer(v))))
    return a.op==='not'?!truth(v):a.op==='-'?-comparable(v):comparable(v)
   }
   case 'binary':{
    const left=expression(a.left)
    if(a.op==='or')return truth(left)?left:expression(a.right)
    if(a.op==='and')return truth(left)?expression(a.right):left
    const right=expression(a.right),result=calc(a.op,left,right)
    evidence.push(compact(left)+' '+a.op+' '+compact(right)+' = '+compact(result))
    return result
   }
   case 'compare':{
    let l=expression(a.args[0])
    for(let i=0;i<a.ops.length;i++){
     const r=expression(a.args[i+1]),ok=compare(a.ops[i],l,r)
     evidence.push(compact(l)+' '+a.ops[i]+' '+compact(r)+' → '+(ok?'đúng':'sai'))
     if(!ok)return false
     l=r
    }
    return true
   }
   case 'choice':return expression(truth(expression(a.cond))?a.yes:a.no)
   case 'call':{
    if(a.id==='float'&&a.args.length===1&&a.args[0].type==='label'&&/^[+-]?inf(?:inity)?$/i.test(a.args[0].value))
     return a.args[0].value.startsWith('-')?-Infinity:Infinity
    const args=a.args.map(a.id==='print'?printArg:expression)
    const v=call(a.id,args)
    if(a.id==='sum'&&!functions.has('sum')&&a.args[0].type==='comprehension'&&args[0].length){
     const outer=env
     env=new Map(outer);env.set('Dãy tạo',args[0])
     let total=0
     for(const [i,value] of args[0].entries()){
      const old=total;total=number(old+value)
      touch(args[0],i);env.set('Tổng',total)
      step('Cộng phần tử '+i+' · '+repr(old)+' + '+repr(value)+' = '+repr(total)+'.')
     }
     env=outer
    }
    if(v!==null)evidence.push(a.id+' → '+compact(v))
    return v
   }
   case 'method':return method(expression(a.obj),a.id,a.args.map(expression))
   case 'index':{
    const items=array(expression(a.obj)),i=idx(items,expression(a.key))
    touch(items,i)
    evidence.push((a.obj.id||'Ô')+'['+i+'] = '+compact(items[i]))
    return items[i]
   }
   case 'slice':return sliceOf(a).get()
  }
  error('Biểu thức chưa hỗ trợ.')
 }
 function ref(dest){
  if(dest.type==='var')return {name:dest.id,get:()=>lookup(dest.id),set:v=>assign(dest.id,v)}
  if(dest.type==='slice')return sliceOf(dest)
  const items=array(expression(dest.obj)),i=idx(items,expression(dest.key))
  touch(items,i)
  return {name:(dest.obj.id||'Ô')+'['+i+']',get:()=>items[i],set:v=>{items[i]=v;check(items)}}
 }
 function test(st,yes,no){
  line=st.line
  const ok=truth(expression(st.value))
  step('Điều kiện '+(ok?'đúng. '+yes:'sai. '+no),code[line].trim())
  return ok
 }
 function literal(a){
  return a.type==='literal'&&typeof a.value==='number'||a.type==='unary'&&['+','-'].includes(a.op)&&literal(a.v)||a.type==='list'&&a.args.every(literal)
 }
 function runBlock(body){
  for(const st of body){
   work();line=st.line
   switch(st.type){
    case 'def':functions.set(st.id,st);break
    case 'assign':{
     let rhs
     const changes=[]
     if(st.op!=='='){
      const target=ref(st.targets[0]),old=target.get()
      rhs=calc(st.op.slice(0,-1),old,expression(st.value))
      if(st.op==='+='&&isList(old)){old.splice(0,old.length,...rhs);rhs=old}
      target.set(rhs)
      changes.push(target.name+' = '+compact(rhs))
     }else{
      rhs=expression(st.value)
      for(const dest of st.targets){
       const many=dest.type==='tuple',targets=many?dest.args:[dest]
       if(many&&array(rhs).length!==targets.length)error('Hai vế phép gán phải có cùng số phần tử.')
       const vs=many?rhs.slice():[rhs]
       targets.forEach((x,i)=>{
        const target=ref(x);target.set(vs[i]);changes.push(target.name+' = '+compact(vs[i]))
       })
      }
     }
     const id=st.targets[0].id||''
     if(!st.indent&&st.op==='='&&id&&st.targets.length===1&&literal(st.value)&&!fields.some(f=>f.key===id)&&fields.length<10){
      fields.push({key:id,line,type:isList(rhs)?rhs.some(isList)?'matrix':'list':'number',value:JSON.parse(JSON.stringify(rhs))})
     }
     step(changes.join(' · '),changes.length>1?'Tính vế phải trước khi cập nhật các vị trí bên trái.':'',id)
     break
    }
    case 'expr':{
     const v=expression(st.value)
     if(st.value.id==='print')step('Kết quả in ra · '+stdout.at(-1))
     else if(st.value.type==='method'&&st.value.obj.type==='var'){
      const id=st.value.obj.id;step('Sau '+st.value.id+', '+id+' = '+compact(lookup(id))+'.','',id)
     }else step('Giá trị nhận được · '+compact(v))
     break
    }
    case 'if':{
     for(const branch of [st,...st.branches]){
      if(branch.type==='else'){line=branch.line;step('Không nhánh nào phía trên thỏa mãn. Chạy nhánh else.')}
      else if(!test(branch,'Chạy khối lệnh bên dưới.','Bỏ qua khối lệnh này.'))continue
      const result=runBlock(branch.block)
      if(result)return result
      break
     }
     break
    }
    case 'for':{
     const list=array(expression(st.value))
     let broken=false
     for(let i=0;i<list.length;i++){
      work();line=st.line;unpack(st.ids,list[i]);touch(list,i)
      step('Lượt '+(i+1)+'. '+st.ids.join(', ')+' = '+compact(list[i])+'.',st.value.id==='range'?'Cận cuối của range không được lấy.':'Duyệt lần lượt các phần tử.',st.ids[0])
      const flow=runBlock(st.block)
      if(flow?.type==='return')return flow
      if(flow?.type==='break'){broken=true;break}
     }
     if(!broken&&st.otherwise){const flow=runBlock(st.otherwise.block);if(flow)return flow}
     break
    }
    case 'while':{
     let broken=false
     while(test(st,'Tiếp tục vòng lặp.','Thoát vòng lặp.')){
      work()
      const flow=runBlock(st.block)
      if(flow?.type==='return')return flow
      if(flow?.type==='break'){broken=true;break}
     }
     if(!broken&&st.otherwise){const flow=runBlock(st.otherwise.block);if(flow)return flow}
     break
    }
    case 'return':{
     const v=st.value?expression(st.value):null
     step('Trả về '+compact(v)+'.')
     return {type:'return',value:v}
    }
    case 'continue':case 'break':
     step(st.type==='break'?'Rời vòng lặp gần nhất.':'Bỏ phần còn lại, chuyển sang lượt tiếp theo.')
     return {type:st.type}
    case 'pass':step('Giữ nguyên trạng thái.');break
   }
  }
 }
 runBlock(body)
 if(!frames.length)error(functions.size?'Hãy gọi hàm với dữ liệu mẫu ở cuối chương trình, ví dụ print(f([3, 1, 2])).':'Chưa có phép tính nào để mô phỏng.')
 return {code,frames,fields,stdout}
}
