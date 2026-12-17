/* 練習の記録を送る。送れなかった分は端末に残し、あとで送り直す */
(function(){
/* 端末に保存できないとき（ブラウザの設定など）は、開いている間だけ mem に持つ */
const mem={};let saved=true;
const store={
  get(k,d){if(k in mem)return mem[k];try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));delete mem[k]}catch(e){mem[k]=v;saved=false}}};
window.store=store;store.set("okaeri-practice-test",1);
const rid=()=>{const a=new Uint8Array(12);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,"0")).join("")};
/* 別のタブで増えた分を消さないように、使うたびに読み直す */
const Q="okaeri-practice-queue", queue=()=>store.get(Q,[]);
let sending=false, timer=0, wait=30000;
const me=()=>store.get("okaeri-practice-me",null);
window.Rec={
  me,
  live:()=>!!CONFIG.API_URL,
  saved:()=>saved,
  waiting:()=>queue().filter(e=>e.type==="practice").length,
  setName(name){const m=me()||{device:rid()};m.name=name;store.set("okaeri-practice-me",m)},
  add(ev){const m=me();if(!m||!CONFIG.API_URL)return;
    // 同じ練習の直しは最後の1件だけ残す
    store.set(Q,[...queue().filter(e=>!ev.try||e.try!==ev.try),{id:rid(),at:new Date().toISOString(),name:m.name,device:m.device,...ev}].slice(-2000));this.flush()},
  /* 開いたことは1日1回だけ送る */
  open(){const d=new Date().toDateString()+(me()||{}).name;if(store.get("okaeri-practice-open","")!==d){store.set("okaeri-practice-open",CONFIG.API_URL?d:"");this.add({type:"open"})}else this.flush()},
  async flush(){
    if(sending||!CONFIG.API_URL||!queue().length)return;
    sending=true;clearTimeout(timer);let ok=false;
    try{while(true){
      const part=queue().slice(0,30);if(!part.length){ok=true;break}
      const ids=new Set(part.map(e=>e.id));
      const r=await fetch(CONFIG.API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({events:part})});
      const j=await r.json();if(!j.ok)break;
      store.set(Q,queue().filter(e=>!ids.has(e.id)));
    }}catch(e){}
    sending=false;
    if(ok)wait=30000;else{timer=setTimeout(()=>Rec.flush(),wait);wait=Math.min(wait*2,600000)}   // 30秒後から、間をあけながら送り直す
    dispatchEvent(new Event("rec"));
  }
};
addEventListener("online",()=>Rec.flush());
document.addEventListener("visibilitychange",()=>{if(!document.hidden)Rec.flush()});
})();
