const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
async function loadFish(){
 const net=new Blob([decode('NETWORK64')]).stream().pipeThrough(new DecompressionStream('gzip'))
 const weights=new Uint8Array(await new Response(net).arrayBuffer())
 const wasm=await WebAssembly.compile(decode('WASM64'))
 const fish=await KuihuaFish({
   instantiateWasm:(imports,cb)=>cb(new WebAssembly.Instance(wasm,imports)),
   preRun:m=>m.FS.writeFile('/xiangqi-c07e94a5c7cb.nnue',weights)
 })
 fish.addMessageListener(line=>{
   if(/^bestmove |^info depth /.test(line))postMessage(line)
 })
 fish.postMessage('uci')
 fish.postMessage('setoption name UCI_ShowWDL value true')
 fish.postMessage('setoption name Hash value 32')
 fish.postMessage('isready')
 return fish
}
let ready
onmessage=async ({data})=>{
 try{
   const fish=await (ready??=loadFish())
   fish.postMessage('position startpos moves '+data.moves)
   fish.postMessage('go '+data.limit)
 }catch(e){postMessage('error '+e)}
}
