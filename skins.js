const boards={azure:'星海',jade:'碧潭',ember:'赤焰',wood:'榧木'}
const sets={regal:'鎏金',jade:'翠玉',neon:'霓虹',wood:'原木'}
const defaults={board:'azure',set:'regal',aura:'#69ffe0'}
let skin={...defaults},aim=-1
try{
 const data=JSON.parse(localStorage.getItem('yi-style'))
 if(data&&Object.hasOwn(boards,data.board)&&Object.hasOwn(sets,data.set)&&/^#[0-9a-f]{6}$/i.test(data.aura))skin=data
}catch{}
const grain=wood.getImageData(0,0,900,1000)
const stars=document.createElement('canvas')
stars.width=900;stars.height=1000
const sky=stars.getContext('2d')
for(let i=0;i<1800;i++){
 const x=Math.random()*900,y=Math.random()*1000,r=Math.random()**5*1.8+.24
 sky.fillStyle='rgba(226,238,255,'+(.12+Math.random()*.62)+')'
 sky.beginPath();sky.arc(x,y,r,0,7);sky.fill()
 if(r>1.94){sky.fillRect(x-5,y-.4,10,.8);sky.fillRect(x-.4,y-5,.8,10)}
}
function river(){
 let waves=''
 for(let n=0;n<19;n++){
   waves+='<path d="M52 '+(483+n*2.3)+' Q118 '+(429+n*5)+' 193 '+(501+n*.7)+' T345 '+(490+n*1.4)+' L425 500" />'
 }
 return '<g fill="none" stroke="var(--shine)" stroke-width="1.1" opacity=".36">'+waves+'<g transform="translate(900 1000) rotate(180)">'+waves+'</g></g>'+
 '<g stroke="var(--gold)" fill="none"><circle cx="450" cy="500" r="39" stroke-width="2"/><circle class="orbit" cx="450" cy="500" r="34" stroke-width="5" stroke-dasharray="3 4 8 4"/><path d="M409 500H350l-8 -5 -8 5 8 5 8 -5M491 500H550l8 -5 8 5 -8 5 -8 -5"/></g>'+
 '<g transform="translate(450 500)"><circle r="27" fill="var(--deep,#714221)"/><path d="M0 -27a27 27 0 0 0 0 54a13.5 13.5 0 0 1 0 -27a13.5 13.5 0 0 0 0 -27" fill="var(--gold)"/><circle cy="-13.5" r="4" fill="var(--deep,#fff3cc)"/><circle cy="13.5" r="4" fill="var(--gold)"/></g>'
}
$('grid').insertAdjacentHTML('beforeend',river())
function decorate(el,data){
 el.dataset.board=data.board;el.dataset.set=data.set
 el.style.setProperty('--aura',data.aura)
}
function applySkin(data){
 const board=$('board')
 decorate(board,data)
 if(data.board==='wood'){wood.putImageData(grain,0,0);return}
 wood.clearRect(0,0,900,1000)
 if(data.board==='azure')wood.drawImage(stars,0,0)
 if(data.board==='jade'){
   wood.save()
   for(let side=0;side<2;side++){
     wood.translate(900,1000);wood.rotate(Math.PI)
     for(let n=0;n<68;n++){
       wood.beginPath()
       wood.moveTo(-20,140+n*7)
       wood.bezierCurveTo(240+n*3,220+n*5,35+n*3,560,480,460+n*1.2)
       wood.strokeStyle='rgba(102,254,208,'+(.08+.07*Math.cos(n*.4))+')'
       wood.stroke()
     }
   }
   wood.restore()
 }
 if(data.board==='ember'){
   wood.save()
   for(let k=0;k<2;k++){
     wood.translate(900,1000);wood.rotate(Math.PI)
     for(let n=0;n<650;n++){
       const x=(Math.sin(n*47.38)+1)*450,y=1000-410*(.5+.5*Math.cos(n*17.1))**3
       wood.fillStyle=n%4?'#ff6e3099':'#ffd45bbc'
       wood.beginPath();wood.ellipse(x,y,.55+n%3*.45,1+n%7*.57,.59,0,7);wood.fill()
     }
   }
   wood.restore()
 }
 const c=getComputedStyle(board).getPropertyValue('--mist').trim()
 for(let j=0;j<42;j++){
   let x=j*24,y=500+Math.sin(j*.14)*199
   const glow=wood.createRadialGradient(x,y,0,x,y,165)
   glow.addColorStop(0,c+'26');glow.addColorStop(1,c+'00')
   wood.fillStyle=glow;wood.fillRect(x-165,y-165,330,330)
 }
}
function studio(){
 let draft={...skin}
 const modal=$('modal')
 const options=(type,items)=>'<div class="choices">'+Object.entries(items).map(([id,text])=>
 '<button data-'+type+'="'+id+'">'+(type==='board'?'<i></i>':'<span class="pair"><span class="piece">将</span><span class="piece red">帅</span></span>')+text+'</button>').join('')+'</div>'
 const html='<section class="sample"><svg viewBox="0 410 900 180">'+$('grid').innerHTML+'</svg><span class="piece">将</span><span class="piece red">帅</span></section><h3>棋盘</h3>'+options('board',boards)+'<h3>棋子</h3>'+options('set',sets)+'<label>落点与轨迹光效<input type="color"></label>'
 modal.classList.add('studio')
 dialog('皮肤定制',html,'保存皮肤',()=>{
   skin={...draft}
   try{localStorage.setItem('yi-style',JSON.stringify(skin));toast('皮肤已保存')}catch{toast('已应用至本局')}
 })
 const close=modal.onclose
 modal.onclose=()=>{
   modal.classList.remove('studio')
   close();applySkin(skin)
 }
 modal.querySelector('form button').focus()
 const sample=modal.querySelector('.sample'),color=modal.querySelector('input')
 function preview(){
   applySkin(draft);decorate(sample,draft);color.value=draft.aura
   sample.style.outline='1px solid '+draft.aura
   modal.querySelectorAll('.choices button').forEach(el=>{
     const key=el.dataset.board?'board':'set'
     el.setAttribute('aria-pressed',el.dataset[key]===draft[key])
     el.onclick=()=>{draft[key]=el.dataset[key];preview();tone(760)}
   })
 }
 color.oninput=()=>{draft.aura=color.value;preview()}
 const restore=document.createElement('button')
 restore.textContent='恢复默认';restore.onclick=()=>{draft={...defaults};preview()}
 modal.querySelector('h2').append(restore)
 preview()
}
function point(i){return [50+i%9*100,50+Math.floor(i/9)*100]}
function guide(j){
 if(aim>=0)squares[aim].classList.remove('aim')
 aim=options.includes(j)?j:-1
 const path=$('route')
 if(aim<0){path.removeAttribute('d');return}
 squares[aim].classList.add('aim')
 path.setAttribute('d','M'+point(selected)+' L'+point(aim))
}
function glide(i,j,piece){
 const [a,b]=point(i),[x,y]=point(j)
 const k=$('board').clientWidth/900
 const offset='translate('+(a-x)*k+'px,'+(b-y)*k+'px)'
 piece.animate([{transform:offset+' scale(1.08)'},{transform:'scale(1.13)',offset:.72},{transform:'scale(.96)',offset:.87},{transform:'scale(1)'}],{duration:240,easing:'ease-out'})
 const line=document.createElementNS('http://www.w3.org/2000/svg','path')
 line.setAttribute('d','M'+[a,b]+' L'+[x,y]);line.style.cssText='stroke-width:9;stroke-linecap:round;stroke-dasharray:none;animation:none'
 $('trail').append(line)
 line.animate([{opacity:.92},{opacity:0}],{duration:330}).onfinish=()=>line.remove()
}
$('wardrobe').onclick=studio
applySkin(skin)
