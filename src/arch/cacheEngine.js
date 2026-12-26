// A byte-addressed teaching cache. Ages and dirtiness belong to a line,
// not to an address. Snapshots copy only the small visible state.
function cacheRun(refs,{size=4,count=4,ways=1,fifo=false,thru=false,skip=false,writes=[],displayBlocks=false}={}){
 const sets=count/ways,lines=Array(count).fill(null),ages=Array(count).fill(-1),dirty=Array(count).fill(false)
 let hits=0,misses=0,reads=0,stores=0
 const out=[],log=[]
 function add(line,msg,i=-1,target=-1,hit=false,evict=null,bypass=false){
  const block=i<0?null:Math.floor(refs[i]/size),set=block===null?null:block%sets
  const state={refs,writes,size,sets,ways,displayBlocks,index:i,target,hit,evict,bypass,block,set,log:[...log],
   tag:block===null?null:Math.floor(block/sets),lines:[...lines],dirty:[...dirty],hits,misses,reads,stores}
  out.push(frame(line,msg,state,'Trúng '+hits,'Trượt '+misses,writes.length?'Ghi RAM '+stores:'Tỉ lệ '+(i<0?'—':fmt(100*hits/(i+1),1)+'%')))
 }
 add(0,'Cache trống có '+sets+' tập, '+ways+' đường mỗi tập. Mỗi dòng chứa '+size+' byte.')
 refs.forEach((addr,i)=>{
  const block=Math.floor(addr/size),set=block%sets,tag=Math.floor(block/sets),write=writes.includes(i)
  const candidates=range(ways).map(j=>set*ways+j)
  let target=candidates.find(j=>lines[j]===block),evict=null
  const hit=target!==undefined,bypass=!hit&&write&&skip
  const prefix=(write?'Ghi ':'Đọc ')+addr+' → khối '+block+', tập '+set+', nhãn '+tag+'. '
  let detail=''
  if(hit){hits++;detail='Trúng dòng '+target+'. '}
  else{
   misses++
   if(bypass){target=-1;stores++;detail='Trượt. Ghi thẳng RAM, bỏ qua cache.'}
   else{
    target=candidates.reduce((j,l)=>ages[j]<=ages[l]?j:l)
    evict=lines[target]
    if(dirty[target]){stores++;detail='Ghi trả khối '+evict+' rồi nạp khối mới. '}
    else detail=evict===null?'Nạp vào dòng '+target+'. ':'Thay khối '+evict+' theo '+(fifo?'FIFO':'LRU')+'. '
    lines[target]=block;dirty[target]=false;reads++
   }
  }
  if(!bypass){
   if(!hit||!fifo)ages[target]=i
   if(write&&thru){stores++;detail+='Ghi RAM.'}
   else if(write){dirty[target]=true;detail+='Đặt bit bẩn.'}
  }
  log.push(hit)
  add(bypass?3:hit?1:2,(prefix+detail).trim(),i,target,hit,evict,bypass)
 })
 return out
}
