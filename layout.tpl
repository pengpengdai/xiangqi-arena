<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>中国象棋 · 弈境</title>
<style>
*{box-sizing:border-box}
:root{--red:#ae3927;--ink:#392c21;--kai:STKaiti,KaiTi,'Kaiti SC','Songti SC','Noto Serif CJK SC',serif;--h:min(82vh, 66vw,850px)}
body{margin:0;color:var(--ink);background:#f6f1e6;font:15px system-ui,sans-serif}
#land{position:fixed;inset:0;width:100%;height:100%;z-index:-1}
button,select{color:inherit;font:inherit;cursor:pointer;background:none;border:0}
button{display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:.16s}
button:hover:not(:disabled){color:var(--red);background-color:#b9824612}
button:disabled{opacity:.45;cursor:default}
button:active:not(:disabled){transform:translateY(1px)}
svg.icon{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
header,main{width:calc(var(--h)*.9 + clamp(304px,24vw,354px) + 32px);margin:auto;display:flex;justify-content:space-between;align-items:center}
header{height:clamp(76px,11vh,112px)}
h1{display:flex;align-items:center;gap:14px;letter-spacing:4px;font: bold 34px var(--kai);margin:0}
.seal{background:var(--red);color:#fff4d9;box-shadow:inset 0 0 0 2px var(--red),inset 0 0 0 3px #ffe2bc;border-radius:7px 5px 7px 4px;font: bold 26px/38px var(--kai);width:38px;text-align:center;letter-spacing:0;transform:rotate(-4deg)}
nav{display:flex;gap:10px}
nav button{padding:9px 12px;border-radius:8px;font-size:14px}
nav button+button{border:1px solid #6e492c38;background:#fffaf28c}
#board{position:relative;width:calc(var(--h)*.9);aspect-ratio:9/10;touch-action:none;user-select:none;-webkit-user-select:none;border-radius:14px;background:linear-gradient(115deg,#ffe1ab99,transparent 32%,#ae652518),#eec183;box-shadow:inset 0 0 0 2px #a5632b,inset 0 0 0 6px #f7cd90,inset 0 0 16px 6px #a2582359,0 5px #975623,0 8px 6px #5b300e30,0 18px 40px #5b300e29}
#wood,#grid,#cells{position:absolute;inset:0;width:100%;height:100%;border-radius:inherit}
#wood{opacity:.28;pointer-events:none}
#cells{display:grid;grid-template-columns:repeat(9,1fr);grid-template-rows:repeat(10,1fr);container-type:inline-size}
#cells button{padding:0;position:relative;transition:none;border-radius:50%;background:none;transform:none}
.piece,.avatar{display:grid;place-items:center;border-radius:50%;font:bold 6.6cqw/1 var(--kai);width:85%;aspect-ratio:1;color:#252622;border:1px solid #985221;background:radial-gradient(circle at 37% 25%,#ffedbf,#f8d496 68%,#dc964c);box-shadow:inset 0 2px 3px #fff3c7,inset 0 -2px 3px #bd732e,0 .38cqw #ab632a,0 .65cqw .6cqw #60330e80;position:relative;text-shadow:0 1px #fff5ce;transition:transform .14s}
.piece:after,.avatar:after{content:'';position:absolute;inset:7%;border-radius:50%;border:.25cqw solid currentColor;box-shadow:0 0 0 .32cqw #ffdfaa,0 0 0 .43cqw currentColor}
.red{color:#b62b1b}
#cells button.own:hover .piece{transform:translateY(-4%)}
#cells .selected .piece,#cells .selected:hover .piece{transform:translateY(-7%) scale(1.06);outline:.48cqw solid #287467}
.mark:before,.target:before{content:'';position:absolute;width:86%;aspect-ratio:1;border:.46cqw solid #27766a;border-radius:14%;clip-path:polygon(0 0,28% 0,28% 28%,72% 28%,72% 0,100% 0,100% 28%,72% 28%,72% 72%,100% 72%,100% 100%,72% 100%,72% 72%,28% 72%,28% 100%,0 100%,0 72%,28% 72%,28% 28%,0 28%)}
.target:before{border-color:#bd321e}
.dot:after{content:'';position:absolute;width:25%;aspect-ratio:1;background:#286958;border-radius:50%;box-shadow:0 0 0 .65cqw #35776438}
.dot:hover:after{transform:scale(1.4)}
.danger .piece{outline:.5cqw solid #e23417}
aside{width:clamp(304px,24vw,354px);height:var(--h);display:flex;flex-direction:column;gap:16px}
.card{border:1px solid #d9c9af;border-radius:16px;background:#fffaf0f5;box-shadow:0 5px 18px #5840270d;padding:20px}
.tabs{display:flex;background:#eee6d8;border-radius:10px;padding:4px;margin-bottom:16px}
.tabs button{flex:1;height:39px;border-radius:7px;font-weight:600}
.tabs .on{background:#fffdf7;color:var(--red);box-shadow:0 2px 6px #593c2021}
.player{display:flex;align-items:center;gap:12px;padding:13px 6px}
.avatar{width:45px;flex:none;font-size:29px;background:#34352e;color:#fff1ce;box-shadow:0 2px 3px #54371c38;border:none;text-shadow:none}
.avatar:after{border:1px solid #ffedcbac;box-shadow:none}
#south .avatar{background:var(--red)}
.player b{font-size:16px}
.player small,.player select{font-size:13px;color:#857663;display:block;padding:0;margin-top:4px}
.player select{color:#675649}
.player time{margin-left:auto;font:500 20px ui-monospace,monospace;color:#857a69}
.active time{color:var(--ink)}
.turn{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:600;color:var(--red)}
.turn:before,.turn:after{content:'';height:1px;flex:1;background:#e6d8c4}
.history{flex:1;min-height:0;display:flex;flex-direction:column}
h2{display:flex;align-items:center;gap:9px;font-size:17px;margin:0 0 14px}
h2 .icon{color:var(--red)}
h2 small{margin-left:auto;font:13px system-ui;color:#8b7961}
.line{display:grid;grid-template-columns:22% 39% 39%;text-align:center;padding:8px 0;font-size:14px}
.labels{background:#f1eadc;color:#75644e;border-radius:6px;font-size:13px}
#log{overflow:auto;flex:1;scrollbar-width:thin}
#log .line{border-bottom:1px solid #eee4d4}
.line span:first-child{color:#97856e}
.empty{height:100%;display:grid;place-content:center;justify-items:center;gap:10px;color:#9e8c75;font-size:14px}
.empty svg{width:40px;height:40px;opacity:.6;stroke-width:1.1}
.actions{display:flex;gap:10px}
.actions button,dialog button{border:1px solid #ceb898;background:#fffbf2;border-radius:10px;height:48px;flex:1;font-weight:600}
button.primary{background:var(--red);border-color:var(--red);color:white;flex:1.45}
button.primary:hover:not(:disabled){background:#952d1e;color:white}
dialog{width:min(390px,90vw);border:1px solid #d9c9af;border-radius:18px;padding:26px;color:inherit;background:#fffbf2}
dialog::backdrop{background:#30231759;backdrop-filter:blur(3px)}
dialog p{line-height:1.8;font-size:15px}
dialog form{display:flex;gap:10px}
#toast{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#3e2b1dea;color:#fff3db;font:bold 26px var(--kai);padding:9px 23px;border-radius:10px;pointer-events:none;white-space:nowrap}
[hidden]{display:none!important}
@media(min-width:761px){:root{--h:max(580px,min(82vh,calc((100vw - 390px)/.9),850px))}}
@media(max-height:830px){.card{padding:14px}.player{padding:9px 5px}.tabs{margin-bottom:8px}aside{gap:12px}}
@media(max-width:920px) and (min-width:761px){:root{--h:min(78vh,calc((100vw - 350px)/.9))}aside{min-height:495px;gap:8px}.card{padding:10px}.player{padding:5px}main,header{width:calc(var(--h)*.9 + 320px)}}
@media(max-width:760px){
header,main{width:min(95vw,540px)}header{height:66px}h1{font-size:24px;letter-spacing:1px;gap:8px}.seal{width:30px;font: bold 20px/30px var(--kai)}nav{gap:2px}nav button{padding:7px;font-size:13px;gap:4px}
main,aside{display:flex;flex-direction:column;gap:12px}aside{display:contents}#board,.card,.actions{width:100%}
.match{order:-1;display:grid;grid-template-columns:1fr auto 1fr;padding:8px 10px}.tabs{grid-column:1/-1;margin-bottom:5px}.tabs button{height:30px;font-size:14px}
.player{gap:7px;padding:3px 0;display:grid;grid-template-columns:auto auto;justify-content:start;row-gap:1px}.avatar{width:32px;font-size:22px;grid-row:span 2}.player b{font-size:13px}.player time{font-size:13px;margin:0}.player select,.player small{display:inline;margin:0 0 0 4px;font-size:11px}.turn{font-size:13px;gap:0}#south{justify-content:end}.history{order:3;flex:auto;height:205px;margin-bottom:18px}.actions{margin-top:4px}.actions button{height:43px}.empty svg{display:none}}
#analysis{grid-column:1/-1;border-top:1px solid #e7d9c5;padding-top:9px;margin-top:5px;font-size:12px;color:#77664f}
#analysis>div{display:flex;justify-content:space-between}
#analysis #bar[hidden],#analysis #odds[hidden]{display:flex!important;visibility:hidden}#analysis{position:relative}#analysis:has(#odds[hidden]):after{content:"落子后显示引擎评估";position:absolute;bottom:3px;left:0;color:#98856e}#analysis.basic:has(#odds[hidden]):after{content:"高手及以上难度提供局势评估"}
#bar{height:5px;border-radius:4px;margin:7px 0 4px}
#analysis.busy #detail{animation:pulse .85s ease-in-out infinite alternate;color:var(--red)}
@keyframes pulse{to{opacity:.48}}
#level{color:var(--red);font-weight:600;cursor:pointer}
@media(min-width:761px) and (max-height:745px){aside{gap:8px}.card{padding:10px}.player{padding:5px}.empty svg{display:none}}
@media(max-width:760px){#analysis{padding-top:6px}#bar{margin:4px 0}#level{font-size:13px}}
/*THEME*/
</style>
<body class="night">
<canvas id="land"></canvas>
<header><h1><span class="seal">弈</span>中国象棋</h1><nav><button id="wardrobe" data-icon="shirt" aria-label="皮肤定制" title="皮肤定制">皮肤</button><button id="theme"></button><button id="effects" title="战斗特效" aria-label="战斗特效"></button><button id="audio"></button><button id="help" aria-label="规则说明" data-icon="book">规则说明</button></nav></header>
<main>
<section id="board" aria-label="棋盘"><canvas id="wood" width="900" height="1000"></canvas><svg id="grid" viewBox="0 0 900 1000"></svg><svg id="trail" viewBox="0 0 900 1000"><path id="route"/></svg><div id="cells"></div><canvas id="fx" width="900" height="1000"></canvas><div id="toast" hidden></div></section>
<aside>
<section class="card match">
<div class="tabs"><button data-icon="cpu" class="on" id="ai">人机对弈</button><button data-icon="users" id="dual">双人对弈</button></div>
<div class="player" id="north"><div class="avatar">将</div><div><b id="opponent">电脑</b><select id="level" aria-label="电脑难度"><option>入门</option><option>高手</option><option>大师</option><option selected>地狱</option></select><small hidden>黑方</small></div><time>00:00</time></div>
<div class="turn" id="turn" aria-live="polite">红方走棋</div>
<div class="player" id="south"><div class="avatar">帅</div><div><b id="me">我方</b><small>红方</small></div><time>00:00</time></div>
<div id="analysis"><div><b id="rating"></b><span id="detail"></span></div><div id="bar" hidden></div><div id="odds" hidden><span class="red"></span><span></span><span></span></div></div>
</section>
<section class="card history"><h2 data-icon="scroll">对局记录<small id="count"></small></h2><div class="line labels"><span>回合</span><span class="red">红方</span><span>黑方</span></div><div id="log"></div></section>
<div class="actions"><button id="undo" data-icon="undo">悔棋</button><button id="give" data-icon="flag">认输</button><button id="reset" class="primary" data-icon="reset">重新开局</button></div>
</aside></main>
<dialog id="modal"><h2></h2><div></div><form method="dialog"><button value="cancel">取消</button><button value="ok" class="primary"></button></form></dialog>
<script id="fish" type="text/plain">/*FISH*/</script><script id="engine">/*ENGINE*/</script><script>/*BATTLE*/
/*APP*/</script></html>
