// Sort rows by second field, numeric-aware.
import*as f from'fs'
let dig=c=>c>='0'&&c<='9'
let cmp=(a,b)=>{
 let i=0,j=0
 while(i<a.length&&j<b.length){
  if(dig(a[i])&&dig(b[j])){
   let u=a.slice(i).match(/^\d+/)[0],v=b.slice(j).match(/^\d+/)[0]
   let s=u.replace(/^0+/,''),t=v.replace(/^0+/,'')
   if(s.length!=t.length)return s.length-t.length
   if(s!=t)return s<t?-1:1
   i+=u.length;j+=v.length
  }else{
   if(a[i]!=b[j])return a[i]<b[j]?-1:1
   i++;j++
  }
 }
 return a.length-i-(b.length-j)
}
let n=f.readdirSync('/input')[0]
let r=(f.readFileSync('/input/'+n)+'').split('\n').slice(0,-1)
r.sort((x,y)=>cmp(x.split('\t')[1],y.split('\t')[1]))
f.mkdirSync('/output',{recursive:true})
f.writeFileSync('/output/'+n.replace(/\.in$/,'.out'),r.join('\n')+'\n')
