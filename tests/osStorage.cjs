module.exports=({assert,last,near})=>{
 near(last(386).total,4+30000/7200+1)
 near(last(386,{rpm:6000,size:800}).total,13)
 const requests=[65,15,90,35,75,5]
 const expected=[
  requests,[65,75,90,35,15,5],[65,75,90,100,35,15,5],
  [65,75,90,100,0,5,15,35],[65,75,90,35,15,5],[65,75,90,5,15,35]
 ]
 for(let i=0;i<6;i++){
  const s=last(387+i)
  assert.deepEqual(s.route.map(v=>v.x),[50,...expected[i]])
  near(s.distance,[305,125,145,185,125,155][i])
 }
 for(const q of [0,1,2])for(let head=0;head<=100;head+=5)for(const dir of [0,1]){
  const all=last(387,{q}).route.slice(1).map(v=>v.x).sort((a,b)=>a-b)
  for(let id=387;id<=392;id++){
   const {route,distance,count}=last(id,{head,q,dir})
   near(count,all.length)
   const order=route.filter(p=>p.kind==='read'||p.kind==='jump').map(p=>p.x)
   assert.deepEqual(order.sort((a,b)=>a-b),all)
   near(distance,route.slice(1).reduce((n,p,i)=>n+Math.abs(p.x-route[i].x),0))
  }
 }
 near(last(389,{dir:1}).distance,140)
 near(last(390,{dir:1}).distance,185)
 near(last(391,{q:2}).distance,45)
 near(last(392,{head:95}).distance,175)
 for(let invalid=1;invalid<=8;invalid++){
  const {wa,fresh,copied}=last(393,{invalid})
  near(wa,8/invalid)
  near(fresh+copied,8)
 }
 assert.deepEqual(last(394).missing,[0,2,4,6])
 assert.deepEqual(last(394,{mode:1}).missing,[])
 for(let a=0;a<16;a++)for(let failed=0;failed<4;failed++){
  const {row,value}=last(395,{a,failed})
  near(row.reduce((n,v)=>n^v,0),0)
  near(value,row[failed])
 }
 for(let offset=0;offset<4096;offset+=128){
  const i=Math.floor(offset/1024)
  for(let id=396;id<=398;id++){
   const s=last(id,{offset})
   near(s.physical,id===396?i+2:[6,1,4,3][i])
   near(s.block*1024+s.within,offset)
   near(s.reads,[1,i+1,2][id-396])
  }
 }
 near(last(399).first,4)
 near(last(399).free,4)
 near(last(399,{n:4}).first,-1)
 near(last(399,{n:5,map:1}).first,2)
 for(const [i,reads] of [[0,1],[11,1],[12,2],[1035,2],[1036,3],[2061,3]])near(last(400,{i}).reads,reads)
 assert.deepEqual(last(400).path,[1,1])
 for(let depth=0;depth<=4;depth++)for(let warm=0;warm<=1;warm++)near(last(401,{depth,warm}).reads,2*(depth+1-warm)+1)
 for(let crash=0;crash<=5;crash++){
  const {a,b,committed}=last(402,{crash})
  assert.equal(committed,crash>=3)
  assert.deepEqual([a,b],crash>=3?[7,9]:[2,4])
 }
}
