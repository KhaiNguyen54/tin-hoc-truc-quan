// One in-memory SQLite connection per visit. SQL is never interpreted as JS.
// Execute in a disposable worker so even a non-terminating query can be stopped.
let sqlite,db
const seed=`
PRAGMA foreign_keys = ON;
CREATE TABLE sinh_vien (
 id INTEGER PRIMARY KEY,
 ten TEXT NOT NULL
);
CREATE TABLE mon_hoc (
 ma TEXT PRIMARY KEY NOT NULL,
 ten TEXT NOT NULL,
 tien_quyet TEXT REFERENCES mon_hoc(ma) ON DELETE RESTRICT
);
CREATE TABLE dang_ky (
 sv INTEGER NOT NULL REFERENCES sinh_vien(id) ON DELETE CASCADE,
 mon TEXT NOT NULL REFERENCES mon_hoc(ma) ON DELETE RESTRICT,
 diem REAL CHECK(diem BETWEEN 0 AND 10),
 PRIMARY KEY (sv, mon)
);
INSERT INTO sinh_vien VALUES (1,'An'),(2,'Bình'),(3,'Chi'),(4,'Dũng');
INSERT INTO mon_hoc VALUES ('A','Toán',NULL),('B','Thuật toán','A'),('C','Học máy','B');
INSERT INTO dang_ky VALUES (1,'A',8),(1,'B',6),(2,'A',9),(3,'B',7);
`
const display=v=>{
 if(v===null)return 'NULL'
 if(v instanceof Uint8Array)return '[BLOB · '+v.length+' byte]'
 const text=String(v)
 return text.length>300?text.slice(0,300)+'…':text
}
function query(sql){
 const tables=[]
 let count=0,budget=1500
 try{
  if(sql.includes('\0'))throw Error('Không cho phép ký tự rỗng U+0000.')
  for(const stmt of db.iterateStatements(sql)){
   if(++count>20)throw Error('Chỉ chạy tối đa 20 câu lệnh một lần.')
   let total=0,headers
   const rows=[]
   while(stmt.step()){
    if(++total>10000)throw Error('Vượt 10.000 hàng. Thử thêm LIMIT hoặc điều kiện WHERE.')
    if(total>80||budget<=0)continue
    headers??=stmt.getColumnNames()
    const row=stmt.get().slice(0,Math.min(24,budget)).map(display)
    rows.push(row);budget-=row.length
   }
   headers??=stmt.getColumnNames()
   if(headers.length)tables.push({count,headers:headers.slice(0,24).map(display),rows,total,columns:headers.length})
  }
  return {tables,count}
 }catch(err){
  return {tables,count,error:display(err.message||err)}
 }
}
self.onmessage=async({data})=>{
 try{
  if(data.type==='init'||data.type==='reset'){
   if(!sqlite)sqlite=await initSqlJs({wasmBinary:data.wasm})
   db?.close()
   db=new sqlite.Database()
   db.run(seed)
   self.postMessage({type:'ready',version:db.exec('SELECT sqlite_version()')[0].values[0][0],seed})
   return
  }
  self.postMessage({type:'result',...query(data.sql)})
 }catch{
  self.postMessage({type:'error'})
 }
}
