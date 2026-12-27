const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let effects=!reduced.matches, frame, endTimer, pendingResult
function clearBattle(){
 cancelAnimationFrame(frame)
 clearTimeout(endTimer);pendingResult=null
 document.getElementById('fx').getContext('2d').clearRect(0,0,900,1000)
}
function controls(){
 document.body.classList.toggle('quiet',!effects)
 const night=document.body.classList.contains('night')
 $('theme').innerHTML=icon(night?'sun':'moon')
 $('theme').title=night?'切换至日景':'切换至夜景'
 $('theme').setAttribute('aria-label',$('theme').title)
 $('effects').innerHTML=icon('spark')
 $('effects').setAttribute('aria-pressed',effects)
 $('effects').title=effects?'关闭战斗特效':'开启战斗特效'
}
function strikeSound(power){
 if(!sound||!ctx)return
 const t=ctx.currentTime,n=ctx.sampleRate*(power ? .55:.28)|0
 const buf=ctx.createBuffer(1,n,ctx.sampleRate),data=buf.getChannelData(0)
 let low=0
 for(let i=0;i<n;i++){
   const a=i/n
   low=low*.8+(Math.random()-.5)*.4
   data[i]=low*Math.sin(Math.PI*a)**.45*(1-a)*1.7
 }
 const noise=ctx.createBufferSource()
 noise.buffer=buf;noise.connect(ctx.destination);noise.start()
 const drum=ctx.createOscillator(),vol=ctx.createGain()
 drum.frequency.setValueAtTime(160,t);drum.frequency.exponentialRampToValueAtTime(39,t+.19)
 vol.gain.setValueAtTime(.42,t);vol.gain.exponentialRampToValueAtTime(.001,t+(power ? .65:.32))
 drum.connect(vol).connect(ctx.destination);drum.start();drum.stop(t+.7)
}
function battle(i,j,victim,check,mate){
 clearBattle()
 if(!effects){if(check&&!mate)toast('将军');return}
 const hit=victim!=='.',big=mate||check
 const piece=squares[j].firstChild
 if(!dragged&&!hit&&!big)glide(i,j,piece)
 else piece?.animate([{transform:'scale(1.19)'},{transform:'scale(.94)',offset:.6},{transform:'scale(1)'}],{duration:190})
 if(!hit&&!big)return
 strikeSound(big)
 const g=$('fx').getContext('2d'),start=performance.now()
 const x=k=>50+k%9*100,y=k=>50+Math.floor(k/9)*100
 const target=big?b.indexOf(s===1?'K':'k'):j
 const angle=Math.atan2(y(j)-y(i),x(j)-x(i))
 const rand=Math.random,life=mate?1550:check?940:670
 const sparks=Array.from({length:mate?155:hit?84:48},(_,n)=>({
   a:rand()*Math.PI*2,r:58+rand()*(mate?320:155),size:2+rand()*7,
   spin:rand()*12,wood:n%5===0,delay:rand()*.11
 }))
 const brush=Array.from({length:42},()=>[rand()*145-72,rand()*90,rand()*82])
 function paint(now){
   const ms=now-start,t=ms/life
   g.clearRect(0,0,900,1000)
   if(t>=1)return
   const fade=Math.min(1,(1-t)*4)
   if(mate){
     g.fillStyle='rgba(14,10,10,'+(.53*fade*Math.min(1,t*5))+')'
     g.beginPath();g.roundRect(0,0,900,1000,17);g.fill()
   }
   for(const k of hit&&big?[j,target]:[target]){
     g.save();g.translate(x(k),y(k))
     const p=Math.min(1,ms/510)
     g.globalAlpha=1-p
     const halo=g.createRadialGradient(0,0,0,0,0,145)
     halo.addColorStop(0,'#fffdd6');halo.addColorStop(.32,'#ffb42cba');halo.addColorStop(1,'#ff3b0000')
     g.fillStyle=halo;g.fillRect(-145,-145,290,290)
     g.rotate(angle)
     g.shadowColor='#ff5a00';g.shadowBlur=14
     for(let q=0;q<3;q++){
       g.rotate(q===1?1.12:.06)
       const a=(1-(1-p)**4)*196+26
       g.fillStyle=['#de3508','#ffe870','#fffde3'][q]
       g.beginPath();g.moveTo(-a,-25);g.quadraticCurveTo(0,35-q*6,a,-31);g.quadraticCurveTo(0,6,-a,-25);g.fill()
     }
     for(let q=0;q<5;q++){
       g.strokeStyle=q%2?'#fffbd1':'#ffc14e';g.lineWidth=(1-p)*6+.2
       g.beginPath();g.arc(0,0,42+95*p+q*3,q*1.26+p*2,q*1.26+p*2+1.06);g.stroke()
     }
     g.restore()
   }
   g.save()
   for(const [idx,z] of sparks.entries()){
     const p=(t-z.delay)/(1-z.delay)
     if(p<=0)continue
     const k=hit&&idx%2?j:target,r=(1-(1-p)**3)*z.r
     g.save();g.translate(x(k)+Math.cos(z.a)*r,y(k)+Math.sin(z.a)*r+p*p*85)
     g.rotate(z.a+(z.wood?p*z.spin:0));g.globalAlpha=(1-p)**.7
     g.fillStyle=z.wood?'#863719':idx%3?'#fff6ad':'#ff8918'
     g.beginPath();g.moveTo(-z.size*(z.wood?1:3),0);g.lineTo(z.size,z.wood?z.size:1.8);g.lineTo(z.size,-2);g.fill()
     if(z.wood){g.fillStyle='#ffcd75';g.fillRect(-z.size/2,0,z.size,3)}
     g.restore()
   }
   g.restore()
   if(big&&ms>90){
     const f=Math.min(1,(ms-90)/160)
     g.save();g.translate(450,500);g.rotate(-.10)
     g.globalAlpha=fade*f
     const scale=(mate?1.33:.89)*(1+.7*(1-f)**3)
     g.scale(scale,scale)
     g.strokeStyle='#1b1512cc'
     for(const [v,a,d] of brush){
       g.lineWidth=4+a*.14;g.beginPath();g.moveTo(-240+a,v);g.lineTo(240-d,v-6);g.stroke()
     }
     g.textAlign='center';g.textBaseline='middle'
     g.font='bold 132px '+getComputedStyle(document.body).getPropertyValue('--kai')
     g.fillStyle='#ffdf8d';g.shadowColor='#b22004';g.shadowBlur=16
     g.fillText(mate?'绝 杀':'将 军',0,0)
     g.restore()
   }
   frame=requestAnimationFrame(paint)
 }
 frame=requestAnimationFrame(paint)
}
