const Xiangqi=(()=>{
const start='rheakaehr.........' + '.c.....c.'+'p.p.p.p.p'+'.'.repeat(18)+'P.P.P.P.P'+'.C.....C.'+'.........'+'RHEAKAEHR'
const names={R:'车',H:'马',E:'相',A:'仕',K:'帅',C:'炮',P:'兵',r:'車',h:'馬',e:'象',a:'士',k:'将',c:'砲',p:'卒'}
const side=p=>p==='.'?0:p===p.toUpperCase()?1:-1
const orth=[[1,0],[-1,0],[0,1],[0,-1]],diag=[[1,1],[1,-1],[-1,1],[-1,-1]]
function moves(b,i){
 const s=side(b[i]),p=b[i].toLowerCase(),x=i%9,y=i/9|0,m=[]
 const inside=(u,v)=>u>=0&&u<9&&v>=0&&v<10
 function add(u,v){if(inside(u,v)&&side(b[v*9+u])!==s)m.push(v*9+u)}
 const crossed=s===1?y<5:y>=5
 if(p==='p'){add(x,y-s);if(crossed){add(x-1,y);add(x+1,y)}}
 if(p==='k'||p==='a'){
 for(let [dx,dy] of p==='k'?orth:diag){
 let u=x+dx,v=y+dy
 if(u>=3&&u<=5&&(s===1?v>=7:v<=2))add(u,v)
 }
 if(p==='k')for(let j=i-9*s;j>=0&&j<90;j-=9*s)if(b[j]!=='.'){if(b[j]===(s===1?'k':'K'))m.push(j);break}
 }
 if(p==='e'||p==='h')for(let [dx,dy] of diag){
 if(p==='e'){
 if((s===1?y+dy*2>=5:y+dy*2<5)&&b[i+dx+dy*9]==='.')add(x+dx*2,y+dy*2)
 }else{
 if(b[i+dx]==='.')add(x+dx*2,y+dy)
 if(b[i+dy*9]==='.')add(x+dx,y+dy*2)
 }}
 if(p==='r'||p==='c')for(let [dx,dy] of orth){
 let screen=false
 for(let u=x+dx,v=y+dy;inside(u,v);u+=dx,v+=dy){
 let j=v*9+u
 if(b[j]==='.'){if(!screen)m.push(j)}
 else if(p==='c'&&!screen)screen=true
 else{if(side(b[j])!==s)m.push(j);break}
 }}
 return m
}
function check(b,s){
 const k=b.indexOf(s===1?'K':'k')
 if(k<0)return true
 for(let i=0;i<90;i++)if(side(b[i])===-s&&moves(b,i).includes(k))return true
 return false
}
function play(b,i,j){let a=b.slice();a[j]=a[i];a[i]='.';return a}
function legal(b,s,only=-1){
 let result=[]
 for(let i=only<0?0:only;i<(only<0?90:only+1);i++)if(side(b[i])===s)
 for(let j of moves(b,i))if(!check(play(b,i,j),s))result.push([i,j])
 return result
}
function notation(b,i,j){
 const s=side(b[i]),num=n=>s===1?'〇一二三四五六七八九'[n]:String(n),file=q=>num(s===1?9-q%9:q%9+1)
 const row=q=>q/9|0,d=row(i)-row(j)
 let a=[]
 for(let k=i%9;k<90;k+=9)if(b[k]===b[i])a.push(k)
 if(s<0)a.reverse()
 let head=names[b[i]]+file(i)
 if(a.length>1)head=((a.length===2?'前后':a.length===3?'前中后':'一二三四五')[a.indexOf(i)])+names[b[i]]
 return head+(d===0?'平':s*d>0?'进':'退')+(i%9===j%9?num(Math.abs(d)):file(j))
}
const values={k:100000,r:900,h:410,c:455,p:95,e:200,a:200,'.':0}
const value=p=>values[p.toLowerCase()]
function evaluate(b){
 let n=0
 for(let i=0;i<90;i++)if(b[i]!=='.'){
 let s=side(b[i]),p=b[i].toLowerCase(),advance=s===1?9-(i/9|0):i/9|0,center=4-Math.abs(i%9-4)
 n+=s*(value(p)+(p==='p'?(advance>=5?95+center*9:advance*6):p==='h'?center*7+Math.min(advance,4)*9:p==='r'||p==='c'?center*3+Math.min(advance,3)*5:0))
 }return n
}
function choose(b,s,level){
 const deadline=performance.now()+[120,480,1500][level]
 let best,nodes=0
 function search(board,color,depth,alpha,beta,ply){
 if((++nodes&63)===0&&performance.now()>deadline)throw 'time'
 if(!depth)return color*evaluate(board)
 let list=legal(board,color)
 if(!list.length)return -200000+ply
 const rank=([i,j])=>value(board[j])*10-value(board[i])*.01
 list.sort((a,b)=>rank(b)-rank(a))
 let high=-Infinity,pick
 for(const move of list){
 let score=-search(play(board,...move),-color,depth-1,-beta,-alpha,ply+1)
 if(!ply)score+=Math.random()*[90,13,4][level]
 if(score>high){high=score;pick=move}
 alpha=Math.max(alpha,score)
 if(alpha>=beta)break
 }
 if(!ply)best=pick
 return high
 }
 try{for(let d=1;d<=[1,2,4][level];d++)search(b,s,d,-Infinity,Infinity,0)}catch(e){if(e!=='time')throw e}
 return best||legal(b,s)[0]
}
return {start,names,side,check,play,legal,notation,choose}
})()
if(typeof module!=='undefined')module.exports=Xiangqi
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope)self.onmessage=e=>self.postMessage(Xiangqi.choose(...e.data))
