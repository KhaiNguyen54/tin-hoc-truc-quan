// Shared by sorting and selection even when a lesson loads in isolation.
const algoArray=wide=>({
   name:'a',label:'Dãy số',value:wide?'25, 11, 24, 12, 18':'5, 1, 4, 2, 8',
   pattern:wide?'^\\s*[1-9][0-9]?(?:[ ,]+[1-9][0-9]?){4}\\s*$':'^\\s*[1-9](?:[ ,]+[1-9]){4}\\s*$',
   hint:'Nhập 5 số từ 1 đến '+(wide?99:9)+', cách nhau bằng dấu phẩy hoặc khoảng trắng.'
 })
