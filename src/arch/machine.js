// A deliberately bounded, local RV32I teaching machine. Assembly source is
// parsed into words, then decoded back from those words for every executed PC.
// It has no access to host code, devices or memory.
const rvOps=new Map()
function define(kind,op,names,funct7){
 names.split(' ').forEach((name,f3)=>{
  if(name!=='-')rvOps.set(name,{name,kind,op,f3,f7:funct7})
 })
}
define('R',51,'add sll slt sltu xor srl or and',0)
define('R',51,'sub - - - - sra',32)
define('R',51,'mul mulh mulhsu mulhu div divu rem remu',1)
define('I',19,'addi - slti sltiu xori - ori andi')
define('shift',19,'- slli - - - srli',0)
define('shift',19,'- - - - - srai',32)
define('load',3,'lb lh lw - lbu lhu')
define('S',35,'sb sh sw')
define('B',99,'beq bne - - blt bge bltu bgeu')
define('U',55,'lui')
define('U',23,'auipc')
define('J',111,'jal')
define('indirect',103,'jalr')
const fixedWords=new Map([['ecall',0x73],['ebreak',0x100073],['fence',0x0ff0000f]])
const abi='zero ra sp gp tp t0 t1 t2 s0 s1 a0 a1 a2 a3 a4 a5 a6 a7 s2 s3 s4 s5 s6 s7 s8 s9 s10 s11 t3 t4 t5 t6'.split(' ')
function encodeRV(name,rd=0,rs1=0,rs2=0,imm=0){
 if(fixedWords.has(name))return fixedWords.get(name)
 const {kind,op,f3,f7}=rvOps.get(name)
 const code=op|rd<<7|f3<<12|rs1<<15
 switch(kind){
  case 'R':return (code|rs2<<20|f7<<25)>>>0
  case 'shift':return (code|imm<<20|f7<<25)>>>0
  case 'S':return (code|rs2<<20|(imm&31)<<7|(imm&0xfe0)<<20)>>>0
  case 'B':return (code|rs2<<20|(imm&0x1000)<<19|(imm&0x7e0)<<20|(imm&30)<<7|(imm&0x800)>>4)>>>0
  case 'U':return (code|imm<<12)>>>0
  case 'J':return (code|(imm&0x100000)<<11|(imm&0x7fe)<<20|(imm&0x800)<<9|imm&0xff000)>>>0
  default:return (code|imm<<20)>>>0
 }
}
function decodeRV(word){
 const op=word&127,rd=word>>>7&31,f3=word>>>12&7,rs1=word>>>15&31,rs2=word>>>20&31,f7=word>>>25
 for(const [name,w] of fixedWords)if(w===word)return {name,kind:'fixed',word}
 const rule=[...rvOps.values()].find(x=>x.op===op&&(['U','J'].includes(x.kind)||x.f3===f3)&&(x.f7===undefined||x.f7===f7))
 if(!rule)throw Error('Mã lệnh chưa hỗ trợ '+hex(word,8))
 const {name,kind}=rule
 let imm=word>>20
 if(kind==='S')imm=word>>25<<5|rd
 if(kind==='B')imm=(word>>31)<<12|(word>>7&1)<<11|(word>>25&63)<<5|word>>7&30
 if(kind==='U')imm=word>>>12
 if(kind==='J')imm=(word>>31)<<20|word&0xff000|(word>>20&1)<<11|word>>20&0x7fe
 if(kind==='shift')imm=rs2
 if(kind==='R')imm=0
 return {name,kind,op,f3,f7,word,imm,rd:['S','B'].includes(kind)?undefined:rd,
  rs1:['U','J'].includes(kind)?undefined:rs1,rs2:['R','B','S'].includes(kind)?rs2:undefined}
}
const basePC=0x100,maxWords=64,maxTicks=192,ramSize=1024
function assembleRV(source,base=basePC){
 if(source.length>4096)throw Error('Mã quá dài. Giới hạn 4096 ký tự.')
 const labels=new Map(),rows=[]
 const fail=(line,m)=>{throw Error('Dòng '+line+'. '+m)}
 for(const [n,raw] of source.split('\n').entries()){
  let text=raw.split('#')[0].trim().toLowerCase()
  const label=text.match(/^([a-z_][a-z_0-9]*):/)
  if(label){
   if(labels.has(label[1]))fail(n+1,'Nhãn '+label[1]+' đã được định nghĩa.')
   labels.set(label[1],base+rows.length*4)
   text=text.slice(label[0].length).trim()
  }
  if(!text)continue
  if(rows.length>=maxWords)fail(n+1,'Tối đa '+maxWords+' lệnh.')
  rows.push({text,line:n+1})
 }
 if(!rows.length)throw Error('Hãy nhập ít nhất một lệnh.')
 const words=rows.map(({text,line},i)=>{
  const error=m=>fail(line,m)
  const reg=s=>{
   const r=/^x(0|[1-9]\d?)$/.test(s)?+s.slice(1):s==='fp'?8:abi.indexOf(s)
   if(r<0||r>31)error('Thanh ghi “'+s+'” không hợp lệ. Dùng x0…x31 hoặc tên ABI.')
   return r
  }
  function number(str,min,max,relative=false){
   let value
   if(relative&&labels.has(str))value=labels.get(str)-base-4*i
   else if(/^[+-]?(?:0x[0-9a-f]+|0b[01]+|[0-9]+)$/.test(str))value=(str[0]==='-'?-1:1)*Number(str.replace(/^[+-]/,''))
   else error(relative?'Cần nhãn đã định nghĩa hoặc độ lệch bằng byte.':'Cần số nguyên thập phân, 0x hoặc 0b.')
   if(value<min||value>max)error('Hằng '+value+' ngoài khoảng '+min+' đến '+max+'.')
   if(relative&&value%4)error('Đích nhảy phải căn 4 byte khi không có lệnh nén.')
   return value
  }
  let name=text.split(/\s/)[0]
  const tail=text.slice(name.length).trim()
  let args=tail?tail.split(',').map(s=>s.trim()):[]
  function count(n){if(args.length!==n||args.includes(''))error(name+' cần '+n+' toán hạng, phân cách bằng dấu phẩy.')}
  // Only one-word aliases, so labels keep the same addresses in both passes.
  switch(name){
   case 'nop':count(0);return encodeRV('addi')
   case 'ret':count(0);return encodeRV('jalr',0,1)
   case 'j':count(1);name='jal';args=['zero',args[0]];break
   case 'mv':count(2);name='addi';args.push('0');break
   case 'li':count(2);name='addi';args.splice(1,0,'zero');break
   case 'not':count(2);name='xori';args.push('-1');break
   case 'neg':count(2);name='sub';args.splice(1,0,'zero');break
   case 'beqz':case 'bnez':count(2);name=name.slice(0,-1);args.splice(1,0,'zero');break
   case 'jal':if(args.length===1)args.unshift('ra');break
   case 'jalr':if(args.length===3)args=[args[0],args[2]+'('+args[1]+')'];break
  }
  if(fixedWords.has(name)){count(0);return encodeRV(name)}
  const rule=rvOps.get(name)
  if(!rule)error('Chưa hỗ trợ lệnh “'+name+'”. Xem danh sách lệnh bên dưới.')
  const {kind}=rule
  count(['U','J','load','S','indirect'].includes(kind)?2:3)
  const [x,y,z]=args
  if(kind==='U')return encodeRV(name,reg(x),0,0,number(y,-524288,1048575))
  if(kind==='J')return encodeRV(name,reg(x),0,0,number(y,-1048576,1048574,true))
  if(kind==='R')return encodeRV(name,reg(x),reg(y),reg(z))
  if(kind==='B')return encodeRV(name,0,reg(x),reg(y),number(z,-4096,4094,true))
  if(kind==='load'||kind==='S'||kind==='indirect'){
   const loc=y.match(/^([^\s()]*)\s*\(\s*(\w+)\s*\)$/)
   if(!loc)error('Dùng dạng độ_lệch(thanh_ghi), ví dụ 4(sp).')
   const imm=number(loc[1]||'0',-2048,2047)
   return encodeRV(name,kind==='S'?0:reg(x),reg(loc[2]),kind==='S'?reg(x):0,imm)
  }
  return encodeRV(name,reg(x),reg(y),0,kind==='shift'?number(z,0,31):number(z,-2048,2047))
 })
 const lines=rows.map(r=>r.text)
 for(const [name,addr] of labels){
  const j=(addr-base)/4
  lines[j]=name+':'+(lines[j]?' '+lines[j]:'')
 }
 return {base,words,source,lines}
}

// Use the input values captured before writeback, including when rd = rs1.
function explainRV({name,kind,imm,inputs:[a,b]},pc,result){
 const rhs=kind==='R'?b:imm
 const arg=n=>n<0?'('+n+')':n
 const wrap=result!==(result|0)?' Giữ 32 bit thấp.':''
 switch(name){
  case 'add':case 'addi':case 'sub':
   return a+(name==='sub'?' − ':' + ')+arg(rhs)+' = '+result+'.'+wrap
  case 'lui':return 'Đặt '+hex(imm)+' vào 20 bit cao, 12 bit thấp bằng 0.'
  case 'auipc':return 'PC '+hex(pc)+' + '+arg(imm<<12)+' = '+hex(result)+'.'
  case 'sltu':case 'sltiu':return 'Không dấu. '+(a>>>0)+' < '+(rhs>>>0)+(result?' đúng.':' sai.')
  case 'slt':case 'slti':return 'Có dấu. '+a+' < '+rhs+(result?' đúng.':' sai.')
  case 'sll':case 'slli':return 'Dịch '+hex(a,8)+' sang trái '+(rhs&31)+' bit.'
  case 'srl':case 'srli':return 'Dịch phải '+(rhs&31)+' bit, chèn 0 vào '+hex(a,8)+'.'
  case 'sra':case 'srai':return 'Dịch phải '+(rhs&31)+' bit, lặp bit dấu của '+a+'.'
  case 'mul':return a+' × '+arg(b)+' = '+BigInt(a)*BigInt(b)+'. Lấy 32 bit thấp.'
  case 'mulh':case 'mulhsu':case 'mulhu':
   return 'Lấy 32 bit cao của '+(name==='mulhu'?a>>>0:a)+' × '+arg(name==='mulh'?b:b>>>0)+'.'
  case 'div':case 'divu':case 'rem':case 'remu':{
   const rem=name.startsWith('rem'),unsigned=name.endsWith('u')
   if(!b)return 'Chia cho 0. '+(rem?'Số dư bằng số bị chia.':'Thương có 32 bit đều bằng 1.')
   if(!unsigned&&a===-2147483648&&b===-1)return 'Tràn phép chia có dấu. Thương bằng −2³¹, dư 0.'
   return (rem?'Số dư':'Thương nguyên')+' của '+(unsigned?a>>>0:a)+' ÷ '+arg(unsigned?b>>>0:b)+' là '+(unsigned?result>>>0:result)+'.'
  }
  default:return hex(a,8)+' '+name.replace(/i$/,'').toUpperCase()+' '+hex(rhs,8)+' = '+hex(result,8)+'.'
 }
}

function runRV({source,base=basePC,init={},data=[],focus=0,inspect=false},custom=''){
 const prog=assembleRV(custom||source,base),r=new Int32Array(32),ram=new Uint8Array(ramSize),view=new DataView(ram.buffer)
 r[2]=ramSize
 for(const [n,v] of Object.entries(init))if(+n)r[n]=v
 for(const [addr,val,len=4] of data)view['setUint'+len*8](addr,val,true)
 const out=[],end=base+prog.words.length*4
 let pc=base,line=0,access=null,stopReason='',count=0
 // Selected teaching examples show the work done before the first write.
 // A learner's own program keeps its original one-step-per-instruction trace.
 const preview=inspect&&!custom
 const snap=(ins,msg,oldpc,written,pending)=>{
  const {rd,rs1,rs2,name,word}=ins
  const before=out.at(-1)?.state
  const mem=!before||access?.write?ram.slice():before.mem
  const state={regs:r.slice(),mem,pc,oldpc,word,count,access,focus,prog,rd,rs1,rs2,name,written,stopReason,inputs:ins.inputs}
  const status=stopReason?'Đã dừng':!count?'Sẵn sàng':access?.write?'RAM '+hex(access.addr):written?'x'+written+' = '+r[written]:name.toUpperCase()
  if(pending)state.pending=pending
  out.push(frame(line,msg,state,'PC '+hex(pc),'Lệnh '+count,pending?.label??status))
 }
 const first=decodeRV(prog.words[0])
 const inputs=[first.rs1,first.rs2].filter(a=>a!==undefined)
 snap(first,'PC = '+hex(pc)+'. '+(inputs.length?'Trước lệnh đầu, '+inputs.map(a=>'x'+a+' = '+r[a]).join(', ')+'. ':'')+'Bấm Từng bước để thực thi.')
 while(pc!==end&&count<maxTicks){
  line=(pc-base)/4
  const oldpc=pc,ins=decodeRV(prog.words[line])
  const {name,kind,rd,rs1,rs2,imm}=ins
  const a=r[rs1]||0,b=r[rs2]||0,u=a>>>0,v=b>>>0
  ins.inputs=[a,b]
  let result,next=pc+4,msg='',written
  const branch=cond=>{
   msg='So sánh '+(name.endsWith('u')?u:a)+' và '+(name.endsWith('u')?v:b)+'. '+(cond?'Lấy nhánh':'Đi tiếp')
   if(cond)next=pc+imm
  }
  access=null
  if(kind==='S'||kind==='load'){
   const addr=(a+imm)>>>0,len={b:1,h:2,w:4}[name[1]],write=kind==='S'
   if(preview&&!count){
    const bytes=range(len).map(i=>hex((b>>>(8*i))&255,2).slice(2)).join(' ')
    const label=write?bytes:addr+' mod '+len+' = '+(addr%len)
    const text=write?'Tách '+b+' thành các byte '+bytes+' theo địa chỉ tăng dần. Chưa ghi RAM.':
     'Kiểm tra căn hàng trước khi đọc. '+label+(addr%len?' nên địa chỉ bị lệch.':' nên địa chỉ hợp lệ về căn hàng.')
    snap(ins,text,oldpc,undefined,{addr,len,write,label})
   }
   if(addr%len)stopReason='Địa chỉ '+hex(addr)+' lệch hàng '+len+' byte. Máy mẫu dừng trước khi truy cập.'
   else if(addr+len>ramSize)stopReason='Địa chỉ '+hex(addr)+' ngoài RAM dữ liệu 0…1023.'
   else{
    focus=addr
    if(write)view['setUint'+len*8](addr,b,true)
    else result=view['get'+(name.endsWith('u')?'Uint':'Int')+len*8](addr,true)
    const value=write?view['getUint'+len*8](addr,true):result
    access={addr,len,write,value}
    msg='Địa chỉ '+a+(imm<0?' − ':' + ')+Math.abs(imm)+' = '+hex(addr)+'. '+(write?'Ghi '+value+' vào '+len:'Đọc '+len)+' byte.'
   }
  }else switch(name){
   case 'add':
    result=a+b
    if(preview&&!count)snap(ins,'ALU tính '+a+' + '+(b<0?'('+b+')':b)+' = '+result+'. Chưa ghi thanh ghi đích.',
     oldpc,undefined,{sum:result,label:'ALU = '+result})
    break
   case 'addi':result=a+imm;break
   case 'sub':result=a-b;break
   case 'and':result=a&b;break
   case 'andi':result=a&imm;break
   case 'or':result=a|b;break
   case 'ori':result=a|imm;break
   case 'xor':result=a^b;break
   case 'xori':result=a^imm;break
   case 'sll':result=a<<(b&31);break
   case 'slli':result=a<<imm;break
   case 'sra':result=a>>(b&31);break
   case 'srai':result=a>>imm;break
   case 'srl':result=u>>>(b&31);break
   case 'srli':result=u>>>imm;break
   case 'slt':result=+(a<b);break
   case 'slti':result=+(a<imm);break
   case 'sltu':result=+(u<v);break
   case 'sltiu':result=+(u<(imm>>>0));break
   case 'lui':result=imm<<12;break
   case 'auipc':result=pc+(imm<<12);break
   case 'beq':branch(a===b);break
   case 'bne':branch(a!==b);break
   case 'blt':branch(a<b);break
   case 'bge':branch(a>=b);break
   case 'bltu':branch(u<v);break
   case 'bgeu':branch(u>=v);break
   case 'jal':case 'jalr':
    result=pc+4;next=name==='jal'?pc+imm:((a+imm)&~1)>>>0
    msg='Chuyển PC tới '+hex(next)+'.';break
   case 'mul':result=Math.imul(a,b);break
   case 'mulh':case 'mulhsu':case 'mulhu':
    result=Number(BigInt(name==='mulhu'?u:a)*BigInt(name==='mulh'?b:v)>>32n);break
   case 'div':result=b?Math.trunc(a/b):-1;break
   case 'divu':result=v?Math.floor(u/v):-1;break
   case 'rem':result=b?a%b:a;break
   case 'remu':result=v?u%v:u;break
   case 'fence':msg='Máy một lõi tuần tự đã hoàn tất các truy cập trước.';break
   case 'ecall':case 'ebreak':stopReason=name.toUpperCase()+' tạo bẫy. Máy mẫu dừng tại PC này.';break
   default:throw Error('Chưa có ngữ nghĩa cho '+name)
  }
  if(next%4)stopReason='Đích '+hex(next)+' không căn hàng 4 byte.'
  else if(next<base||next>end)stopReason='Đích '+hex(next)+' ngoài đoạn lệnh đã nạp.'
  if(stopReason){snap(ins,stopReason,oldpc);break}
  if(kind==='B')msg+=' → PC = '+hex(next)+'.'
  if(rd!==undefined){
   if(!msg)msg=explainRV(ins,pc,result)
   if(rd){
    r[rd]=result;written=rd
    msg+=' x'+rd+' ← '+r[rd]+'.'
   }else msg+=' x0 bỏ qua lần ghi.'
  }
  pc=next;count++
  if(count===maxTicks&&pc!==end){
   stopReason='Tạm dừng ở giới hạn '+maxTicks+' lệnh. Kiểm tra điều kiện thoát.'
   msg=stopReason
  }
  snap(ins,msg.trim(),oldpc,written)
 }
 out[0].program=prog
 return out
}
