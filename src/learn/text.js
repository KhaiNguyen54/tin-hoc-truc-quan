// Shared by the Vietnamese examples and the free-text workshop. Operate on
// arrays of tokens so changing segmentation also changes the denominators.
const vnText=(()=>{
 const lower=s=>s.normalize('NFC').toLocaleLowerCase('vi')
 const pieces=s=>lower(s).match(/[\p{L}\p{M}\p{N}]+|[^\s]/gu)||[]
 const word=t=>/[\p{L}\p{N}]/u.test(t)
 function dictionary(source){
  const index=new Map()
  for(const raw of new Set(source.split(/[,;\n]+/).map(s=>lower(s.trim()).replace(/\s+/g,' ')))){
   const phrase=pieces(raw)
   if(phrase.length<2||!phrase.every(word))continue
   const prefix=phrase[0]
   if(!index.has(prefix))index.set(prefix,[])
   index.get(prefix).push(phrase)
  }
  for(const phrases of index.values())phrases.sort((a,b)=>b.length-a.length)
  return index
 }
 function tokenize(s,index){
  const a=pieces(s),out=[]
  for(let i=0;i<a.length;){
   const w=a[i]
   if(!word(w)){i++;continue}
   // Punctuation breaks a phrase even though we later omit it from scoring.
   const match=index?.get(w)?.find(b=>i+b.length<=a.length&&b.every((v,j)=>a[i+j]===v))
   if(match){out.push(match.join('_'));i+=match.length}
   else{out.push(w);i++}
  }
  return out
 }
 function counts(a,n=1){
  const m=new Map()
  for(let i=0;i+n<=a.length;i++){
   const key=n===1?a[i]:a.slice(i,i+n).join(' ')
   m.set(key,1+(m.get(key)||0))
  }
  return m
 }
 function cosine(a,b){
  let aa=0,bb=0,dot=0
  for(const [k,x] of a){aa+=x*x;dot+=x*(b.get(k)||0)}
  for(const x of b.values())bb+=x*x
  return aa&&bb?Math.max(-1,Math.min(1,dot/Math.sqrt(aa*bb))):null
 }
 const idf=(n,df)=>1+Math.log((n+1)/(df+1))
 function search(docs,query){
  const df=new Map()
  for(const doc of docs)for(const term of new Set(doc))df.set(term,(df.get(term)||0)+1)
  function weights(a){
   const out=new Map()
   for(const [k,f] of counts(a))if(df.has(k))out.set(k,f*idf(docs.length,df.get(k)))
   return out
  }
  const q=weights(query)
  return {df,q,results:docs.map((a,i)=>{
   const vector=weights(a)
   return {i,vector,score:cosine(q,vector)}
  }).sort((a,b)=>(b.score??-1)-(a.score??-1)||a.i-b.i)}
 }
 function bleu(ref,hyp,n=2){
  const r=ref.length,c=hyp.length
  const bp=c?Math.exp(Math.min(0,1-r/c)):0
  const parts=Array.from({length:n},(_,i)=>{
   const rn=counts(ref,i+1),hn=counts(hyp,i+1)
   let hit=0
   for(const [k,m] of hn)hit+=Math.min(m,rn.get(k)||0)
   const total=Math.max(0,c-i)
   return {hit,total,p:total?hit/total:null}
  })
  const valid=r&&parts.every(({p})=>p!=null)
  const score=valid?bp*parts.reduce((prod,v)=>prod*v.p,1)**(1/n):null
  return {bp,parts,score}
 }
 // Only one row of LCS lengths is needed. For WER keep backpointers to
 // reconstruct an actual alignment. Ties prefer a substitution, then deletion.
 function compare(ref,hyp){
  const r=ref.length,c=hyp.length
  const lcs=new Uint32Array(c+1)
  const distance=Array.from({length:r+1},()=>new Uint32Array(c+1))
  for(let j=0;j<=c;j++)distance[0][j]=j
  for(let i=1;i<=r;i++){
   let prev=0
   distance[i][0]=i
   for(let j=1;j<=c;j++){
    const match=ref[i-1]===hyp[j-1],up=lcs[j]
    lcs[j]=match?prev+1:Math.max(up,lcs[j-1]);prev=up
    distance[i][j]=match?distance[i-1][j-1]:1+Math.min(distance[i-1][j-1],distance[i-1][j],distance[i][j-1])
   }
  }
  const ops=[]
  let i=r,j=c
  while(i||j){
   const d=distance[i][j]
   if(i&&j&&ref[i-1]===hyp[j-1])ops.push(['=',ref[--i],hyp[--j]])
   else if(i&&j&&d===distance[i-1][j-1]+1)ops.push(['S',ref[--i],hyp[--j]])
   else if(i&&d===distance[i-1][j]+1)ops.push(['D',ref[--i],''])
   else ops.push(['I','',hyp[--j]])
  }
  const edits=distance[r][c],common=lcs[c]
  return {ops:ops.reverse(),edits,common,wer:r?edits/r:null,
   rouge:r+c?2*common/(r+c):null,precision:c?common/c:null,recall:r?common/r:null}
 }
 return {tokenize,dictionary,counts,cosine,idf,search,bleu,compare}
})()
