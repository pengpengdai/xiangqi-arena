const $=id=>document.getElementById(id),X=Xiangqi
const icons={shirt:'M8 3a4 4 0 008 0l6 4-3 5-2-1v10H7V11l-2 1-3-5z',
sun:'M17 12a5 5 0 11-10 0 5 5 0 0110 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
moon:'M21 14A9 9 0 0110 3a8 8 0 0011 11z',
spark:'M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2v6M16 5h6',
cpu:'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',users:'M15 21v-2a5 5 0 00-5-5H7a5 5 0 00-5 5v2 M12 7a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0 M16 4q6 3 0 7m2 4q4 1 4 6',scroll:'M6 18V5a3 3 0 013-3h10a3 3 0 013 3v2h-5M19 2q-2 0-2 3v14a3 3 0 01-3 3H5a3 3 0 01-3-3v-1h9q0 4 3 4M9 8h5m-5 4h4',undo:'M3 4v7h7M3 11q4-6 10-5a8 8 0 010 16',flag:'M5 22V3q4-2 8 0t8 0v11q-4 2-8 0t-8 0',reset:'M3 4v6h6M3 10a9 9 0 119 11 9 9 0 01-8-5',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',sound:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8m3-11q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m0-6-6 6'}
const icon=k=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin',icon(e.dataset.icon)))
function scenery(){
 let c=$('land'),w=c.width=innerWidth,h=c.height=innerHeight,g=c.getContext('2d'),seed=72
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const night=document.body.classList.contains('night')
 const sky=g.createLinearGradient(0,0,0,h)
 sky.addColorStop(0,'#071822');sky.addColorStop(.48,'#447379');sky.addColorStop(1,'#87a099')
 g.fillStyle=night?sky:'#f6f1e6';g.fillRect(0,0,w,h)
 let x=Math.max(30,(w-$('board').getBoundingClientRect().width-document.querySelector('aside').offsetWidth-32)*.25),y=h*.23
 if(night){
   for(let n=0;n<210;n++){
     g.fillStyle='rgba(255,237,195,'+rand()*.8+')'
     g.beginPath();g.arc(rand()*w,rand()*h*.45,rand()*1.2,0,7);g.fill()
   }
   const glow=g.createRadialGradient(x,y,0,x,y,169)
   glow.addColorStop(0,'#ffe8ac78');glow.addColorStop(1,'#ffeda800')
   g.fillStyle=glow;g.fillRect(x-169,y-169,338,338)
 }
 g.fillStyle=night?'#ffefc4':'#cf62475c';g.beginPath();g.arc(x,y,Math.min(43,x*.55,w*.031),0,7);g.fill()
 for(let n=0;n<7;n++){
 let a=x+rand()*w*.065,b=y+rand()*65-34,l=3+rand()*6
 g.strokeStyle=night?'#0c2026':'#453e32a0';g.beginPath();g.moveTo(a-l,b-2);g.lineTo(a,b+1);g.lineTo(a+l,b-3);g.stroke()
 }
 for(let n=0;n<7;n++){
 let z=h*(.35+n*.098),gradient=g.createLinearGradient(0,z-h*.1,0,z+h*.24)
 if(night){
 gradient.addColorStop(0,['#42656c','#30545d','#1e424d','#163540','#0c2a32','#071f29','#06161e'][n])
 gradient.addColorStop(1,n>4?'#081c24':'#779d9b')
 }else gradient.addColorStop(0,'rgba(67,82,70,'+(.13+n*.045)+')');if(!night)gradient.addColorStop(1,'#f6f1e680')
 g.fillStyle=gradient;g.beginPath();g.moveTo(0,h)
 let jitter=0
 for(let i=0;i<=w;i++){
 jitter=jitter*.96+rand()*3-1.5
 let v=z+h*(.16*Math.sin(i/w*Math.PI)+.064*Math.sin(i/67+n*2)+.024*Math.cos(i/24-n)+.009*Math.sin(i/9))+jitter
 g.lineTo(i,v)
 if(n>2&&rand()<.28){
 let t=rand()*(n-2)*7
 for(let j=0;j<5;j++){g.lineTo(i-t*.14*(1-j/5),v-t*j/5);g.lineTo(i,v-t*(j+1)/5);g.lineTo(i+t*.14*(1-j/5),v-t*j/5)}
 g.lineTo(i,v)
 }
 }
 g.lineTo(w,h);g.fill()
 }
 if(night)for(let n=0;n<180;n++){
   const u=rand()*w,v=h*(.56+rand()*.44)
   g.fillStyle='#ffda7c';g.shadowColor='#ffb03b';g.shadowBlur=7
   g.beginPath();g.arc(u,v,rand()*1.8,0,7);g.fill()
 }
 let d=g.getImageData(0,0,w,h)
 for(let i=0;i<d.data.length;i+=4){let v=rand()*9-4.5;for(let j=0;j<3;j++)d.data[i+j]+=v}
 g.putImageData(d,0,0)
}
controls()
$('theme').onclick=()=>{document.body.classList.toggle('night');controls();scenery()}
$('effects').onclick=()=>{
 effects=!effects;controls()
 if(!effects){const reveal=pendingResult;clearBattle();reveal?.()}
 toast(effects?'特效已开启':'特效已关闭')
}
scenery();window.addEventListener('resize',scenery)
let wood=$('wood').getContext('2d')
for(let i=0;i<2800;i++){
 let y=Math.random()*1020-10
 wood.strokeStyle=Math.random()>.45?'#85420e39':'#fff2c768'
 wood.lineWidth=Math.random()*2
 wood.beginPath();wood.moveTo(0,y);wood.bezierCurveTo(300,y+12*Math.sin(y/49),620,y-6,900,y+6*Math.cos(y/68));wood.stroke()
}
let path='M350 50l200 200m0-200L350 250M350 750l200 200m0-200L350 950'
for(let i=0;i<10;i++)path+='M50 '+(50+i*100)+'h800'
for(let i=0;i<9;i++)path+='M'+(50+i*100)+' 50v'+(i===0||i===8?'900':'400m0 100v400')
for(let j of [2,3,6,7])for(let i of j===2||j===7?[1,7]:[0,2,4,6,8])for(let dx of [-1,1])for(let dy of [-1,1]){
 if(i+dx<0||i+dx>8)continue
 path+='M'+(50+i*100+dx*26)+' '+(50+j*100+dy*8)+'h'+(-18*dx)+'v'+18*dy
}
$('grid').innerHTML='<g fill="none" stroke="#72401d" stroke-width="2"><rect x="37" y="37" width="826" height="926" stroke-width="5"/><path d="'+path+'"/></g><g fill="#673918" font-size="60" font-weight="bold" style="font-family:var(--kai)" text-anchor="middle"><text x="240" y="521">楚　河</text><text x="660" y="521">汉　界</text></g>'
let dragged=false,latest,b,s,historyList,selected,options,over,elapsed,last,worker,timer,notice,dual=false,sound=true,ctx,drag
const squares=Array.from({length:90},(_,i)=>{
 let el=document.createElement('button');el.dataset.i=i;$('cells').append(el)
 el.onclick=e=>{if(!e.detail)tap(i)}
 return el
})
function audioLabel(){$('audio').setAttribute('aria-label',sound?'关闭音效':'开启音效');$('audio').innerHTML=icon(sound?'sound':'mute')+(sound?'音效开':'音效关')}
audioLabel()
function tone(freq){
 if(!sound||!window.AudioContext)return
 ctx??=new AudioContext()
 ctx.resume()
 let o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime
 o.connect(a).connect(ctx.destination);o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(freq*.43,t+.07)
 a.gain.value=.3;a.gain.exponentialRampToValueAtTime(.0001,t+.12);o.start();o.stop(t+.13)
}
$('audio').onclick=()=>{sound=!sound;audioLabel();tone(760)}
function tick(){
 let now=performance.now()
 if(historyList.length&&!over&&!$('modal').open)elapsed[s]+=now-last
 last=now
 for(let k of [1,-1]){
 let sec=Math.floor(elapsed[k]/1000)
 $(k===1?'south':'north').querySelector('time').textContent=[Math.floor(sec/60),sec%60].map(x=>String(x).padStart(2,'0')).join(':')
 }
}
function render(){
 guide(-1)
 let prev=historyList.at(-1),danger=X.check(b,s),can=!over&&(dual||s===1)
 squares.forEach((el,i)=>{
 let p=b[i],own=can&&X.side(p)===s,valid=options.includes(i)
 el.className=[own?'own':'',i===selected?'selected':'',prev?.move.includes(i)?'mark':'',valid?p==='.'?'dot':'target':'',danger&&p===(s===1?'K':'k')?'danger':''].join(' ')
 el.style.cursor=own||valid?'pointer':'default'
 if(el.dataset.p!==p){
 el.innerHTML=p==='.'?'':'<span class="piece '+(X.side(p)===1?'red':'')+'">'+X.names[p]+'</span>'
 el.dataset.p=p
 }
 el.setAttribute('aria-label',(i%9+1)+'列'+(Math.floor(i/9)+1)+'行 '+(p==='.'?'空位':(X.side(p)===1?'红':'黑')+X.names[p])+(valid?' 可走':''))
 })
 $('turn').textContent=over||((s===1?'红方':'黑方')+(can?'走棋':'思考中…')+(danger?' · 被将军':''))
 $('turn').style.color=s===1?'var(--red)':'var(--ink)'
 $('south').classList.toggle('active',s===1);$('north').classList.toggle('active',s<0)
 refresh()
 $('undo').disabled=!prev;$('give').disabled=!!over
}
function log(){
 const record=h=>h?h.name+(h.b[h.move[1]]!=='.'?'<em>吃'+X.names[h.b[h.move[1]]]+'</em>':''):'—'
 let rows=''
 for(let i=0;i<historyList.length;i+=2)rows+='<div class="line"><span>'+(i/2+1)+'</span><span class="red">'+record(historyList[i])+'</span><span>'+(record(historyList[i+1]))+'</span></div>'
 $('count').textContent=Math.ceil(historyList.length/2)+' 回合'
 $('log').innerHTML=rows||'<div class="empty">'+icon('scroll')+'等待落子</div>'
 $('log').scrollTop=$('log').scrollHeight
}
function stop(){clearTimeout(timer);worker?.terminate();worker=null}
function clearPick(){selected=-1;options=[]}
function reset(){
 clearBattle()
 stop();idleFish?.terminate();idleFish=null;latest=null;b=[...X.start];s=1;historyList=[];clearPick();over='';elapsed={1:0,'-1':0};$('toast').hidden=true
 $('ai').classList.toggle('on',!dual);$('dual').classList.toggle('on',dual)
 $('level').hidden=dual;$('north').querySelector('small').hidden=!dual
 $('me').textContent=dual?'玩家一':'我方';$('opponent').textContent=dual?'玩家二':'电脑'
 tick();render();log()
}
function toast(msg){clearTimeout(notice);$('toast').textContent=msg;$('toast').hidden=false;notice=setTimeout(()=>$('toast').hidden=true,850)}
function dialog(title,body,action,fn,cancel='取消'){
 clearBattle();const d=$('modal');d.classList.toggle('result',!!over&&action==='再来一局');tick();d.querySelector('h2').textContent=title;d.querySelector('div').innerHTML=body
 let [no,yes]=d.querySelectorAll('form button')
 no.hidden=!fn;no.textContent=cancel;yes.textContent=action
 d.returnValue='';d.onclose=()=>{last=performance.now();if(d.returnValue==='ok')fn?.();if(!over&&!dual&&s===-1)think()}
 stop();d.showModal()
}
function finish(result,reason){
 stop();over=result;render()
 const reveal=()=>dialog(result,'<p>'+reason+'，本局共走了 '+historyList.length+' 步。</p>','再来一局',reset,'查看棋局')
 if(reason==='将死'&&effects){
   pendingResult=reveal;endTimer=setTimeout(reveal,1550)
 }else reveal()
}
function move(i,j){
 tick();historyList.push({b,s,latest,move:[i,j],name:X.notation(b,i,j),elapsed:{...elapsed}})
 const victim=b[j]
 tone(victim==='.'?620:370)
 b=X.play(b,i,j);s=-s;clearPick();render();log()
 let danger=X.check(b,s)
 const stuck=!X.legal(b,s).length
 battle(i,j,victim,danger,danger&&stuck)
 if(stuck)return finish(s===1?'黑方胜':'红方胜',danger?'将死':'困毙')
 if(historyList.filter(h=>h.s===s&&h.b.join('')===b.join('')).length>=2)return finish('和棋','同一局面出现三次')

 if(!dual&&s<0)think()
}
const workerUrl=URL.createObjectURL(new Blob([$('fish').textContent],{type:'text/javascript'}))
let idleFish=null
const coord=i=>'abcdefghi'[i%9]+(9-Math.floor(i/9))
const square=(file,rank)=>(9-Number(rank))*9+'abcdefghi'.indexOf(file)
function analysis(info){
 $('analysis').hidden=dual
 $('analysis').classList.toggle('basic',!$('level').selectedIndex)
 $('analysis').classList.toggle('busy',!over&&!dual&&s<0)
 $('detail').textContent=info||($('level').selectedIndex?'葵花鱼 · NNUE':'基础引擎')
 let values=latest?.wdl
 if(over)values=over==='和棋'?[0,100,0]:over==='红方胜'?[100,0,0]:[0,0,100]
 $('odds').hidden=!values
 $('rating').textContent=values?'胜和负估计':'局势分析'
 if(!values)return
 Array.from($('odds').children).forEach((el,i)=>{
   el.textContent=['红胜 ','和棋 ','黑胜 '][i]+values[i]+'%'
 })
 $('bar').hidden=false
 $('bar').style.background='linear-gradient(to right,#b44330 '+values[0]+'%,#d4c4ab '+values[0]+'% '+(100-values[2])+'%,#383831 '+(100-values[2])+'%)'
}
function refresh(){
 $('bar').hidden=true
 analysis(latest?.label)
}
function think(){
 stop()
 const level=$('level').selectedIndex
 latest=null;refresh()
 function basic(failed){
   stop()
   const pick=X.choose(b,s,failed?1:0)
   latest={label:failed?'引擎不可用 · 基础应急':'基础引擎'}
   move(...pick)
 }
 if(!level){timer=setTimeout(()=>basic(false),400);return}
 analysis('葵花鱼 · 计算中')
 const limits=['','depth 5 movetime 500','depth 12 movetime 1500','movetime 4000']
 const started=performance.now()
 try{
   worker=idleFish||new Worker(workerUrl);idleFish=null
   const current=worker
   timer=setTimeout(()=>{if(worker===current)basic(true)},8500)
   current.onerror=()=>{if(worker===current)basic(true)}
   current.onmessage=({data})=>{
     if(worker!==current)return
     if(data.startsWith('info')){
       const depth=data.match(/depth (\d+)/)?.[1],wdl=data.match(/wdl (\d+) (\d+) (\d+)/)
       if(!depth||!wdl)return
       const red=Math.round(+wdl[3]/10),black=Math.min(100-red,Math.round(+wdl[1]/10))
       latest={label:'葵花鱼 · 深度 '+depth,wdl:[red,100-red-black,black]}
       analysis(latest.label)
       return
     }
     const m=data.match(/^bestmove ([a-i])([0-9])([a-i])([0-9])/)
     if(!m)return basic(true)
     const i=square(m[1],m[2]),j=square(m[3],m[4])
     if(!X.legal(b,s,i).some(pair=>pair[1]===j))return basic(true)
     clearTimeout(timer);worker=null;idleFish=current
     current.onmessage=current.onerror=null
     timer=setTimeout(()=>move(i,j),Math.max(0,420-(performance.now()-started)))
   }
   current.postMessage({moves:historyList.map(h=>h.move.map(coord).join('')).join(' '),limit:limits[level]})
 }catch{basic(true)}
}
function tap(i){
 if(over||(!dual&&s<0))return
 if(options.includes(i))return move(selected,i)
 if(X.side(b[i])===s&&selected!==i){
 selected=i;options=X.legal(b,s,i).map(m=>m[1]);tone(950)
 if(!options.length)toast('此子无路可走')
 }else clearPick()
 render()
}
const cells=$('cells')
cells.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary||over||(!dual&&s<0))return
 let i=+e.target.closest('button').dataset.i
 cells.setPointerCapture(e.pointerId)
 drag={i,x:e.clientX,y:e.clientY,el:X.side(b[i])===s?squares[i].firstChild:null}
}
cells.onpointermove=e=>{
 if(!drag&&selected>=0&&e.pointerType==='mouse'){
   const j=Number(e.target.closest('button')?.dataset.i)
   if(j!==aim)guide(j)
 }
 if(!drag?.el||!e.isPrimary)return
 let x=e.clientX-drag.x,y=e.clientY-drag.y
 if(!drag.moving&&Math.hypot(x,y)<6)return
 if(!drag.moving&&selected!==drag.i)tap(drag.i)
 const dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('#cells button')
 guide(Number(dest?.dataset.i))
 drag.moving=true;drag.el.style.cssText='z-index:4;transition:none;pointer-events:none;transform:translate('+x+'px,'+y+'px) scale(1.1)'
}
cells.onpointerleave=()=>guide(-1)
cells.onpointercancel=()=>{guide(-1);if(drag?.el)drag.el.style.cssText='';drag=null}
cells.onpointerup=e=>{
 if(!drag||!e.isPrimary)return
 let {i,moving}=drag
 let dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('#cells button')
 cells.onpointercancel()
 if(!dest)return
 let j=+dest.dataset.i
 if(moving){if(options.includes(j)){dragged=true;tap(j);dragged=false}}else if(i===j)tap(i)
}
$('undo').onclick=()=>{
 clearBattle();stop();let h=historyList.pop()
 if(!dual&&h.s===-1)h=historyList.pop()
 latest=h.latest;b=h.b;s=h.s;elapsed=h.elapsed;over='';clearPick();$('toast').hidden=true;last=performance.now();tick();render();log()
}
function restart(mode){
 let run=()=>{dual=mode;reset()}
 if(historyList.length&&!over)dialog(mode===dual?'重新开局？':'切换对弈模式？','<p>当前棋局和对局记录将被清空。</p>','确认',run)
 else run()
}
$('ai').onclick=()=>dual&&restart(false)
$('dual').onclick=()=>!dual&&restart(true)
$('reset').onclick=()=>restart(dual)
$('level').onchange=()=>{idleFish?.terminate();idleFish=null;latest=null;refresh();if(s<0&&!over)think()}
$('give').onclick=()=>{
 let red=!dual||s===1
 dialog((red?'红方':'黑方')+'确认认输？','<p>认输后将结束本局。</p>','认输',()=>finish(red?'黑方胜':'红方胜',red?'红方认输':'黑方认输'))
}
$('help').onclick=()=>dialog('规则说明','<p>红方先走。点选棋子，再点绿点移动或点红框吃子。也可拖动棋子落子。彩色边角标出上一步。</p><p>车走直线，马走日且不能蹩腿，象走田、不能塞象眼或过河。炮隔一子吃子，平移同车。士斜走一步，将帅直走一步，均限九宫内。兵卒每次向前一步，过河后也可左右移动一步。</p><p>将帅不能照面，受将必须解将。无合法着法判负。本游戏简化长将、长捉规则，同一方走棋的相同局面出现三次判和。</p><p>高手、大师、地狱使用葵花鱼（基于 Pikafish）计算，分别限制为 5 层、12 层和每步约 4 秒。胜和负为黑方思考时对当前局面的模型估计，落子后保留上次结果。入门使用基础引擎。</p><p>第一步后开始累计用时，无时限。人机模式悔棋会退回到你上次落子前。</p>','知道了')
/*SKINS*/
reset();setInterval(tick,500)
