const MODES=[["script","① 台本を見て"],["keys","② キーワード"],["none","③ 何も見ないで"]];
const MODE_JA={script:"台本を見ながら",keys:"キーワードだけ見て",none:"何も見ないで"};
const PASS=65;   // ③でこの割合(%)以上言えたら「覚えた」
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let best=store.get("okaeri-practice-best",{});   // {場所id:{script:80,keys:..,none:..}}
let TOUR=null, SPOTS=[];
const state={view:"home",spot:0,mode:"script",showJa:false,text:"",result:null,error:""};
const $=id=>document.getElementById(id), app=()=>$("app");
const UA=navigator.userAgent, IN_LINE=/\bLine\//i.test(UA), ANDROID=/Android/i.test(UA);
const SR=window.SpeechRecognition||window.webkitSpeechRecognition, canMic=!!SR&&!IN_LINE;
const canSpeak="speechSynthesis" in window&&!IN_LINE;

const markOf=s=>s>=85?["◎","m-a"]:s>=PASS?["◯","m-b"]:s>=40?["△","m-c"]:["✕","m-d"];
const doneCount=t=>t.spots.filter(s=>((best[s.id]||{}).none??-1)>=PASS).length;
const here=()=>SPOTS[state.spot];
function setTour(id){TOUR=TOURS.find(t=>t.id===id)||null;SPOTS=TOUR?TOUR.spots:[]}
function quiet(){stopMic();stopVoice()}
/* 画面の切りかえ。スマホの「戻る」でも1つ前の画面に戻る */
function go(view,o={}){quiet();Object.assign(state,{view,text:"",result:null,error:"",showJa:false},o);
  history.pushState({view,tour:TOUR&&TOUR.id,spot:state.spot,mode:state.mode},"");render();top0()}
/* 画面が変わったら見出しへ、同じ画面の中では押したボタンへ、位置を戻す（キーボードと読み上げのため） */
function focusTo(sel){const e=app().querySelector(sel);if(e)e.focus({preventScroll:true})}
function top0(){scrollTo(0,0);focusTo("[data-head]")}
addEventListener("popstate",e=>{quiet();const d=e.state||{view:"home"};setTour(d.tour);
  Object.assign(state,{view:TOUR||d.view==="name"?d.view:"home",spot:d.spot||0,mode:d.mode||"script",text:"",result:null,error:"",showJa:false});render();top0()});

function render(){
  if(!Rec.me()||state.view==="name") return renderName();
  if(state.view==="home"||!TOUR) return renderHome();
  if(state.view==="list") return renderList();
  if(state.view==="route") return renderRoute();
  renderSpot();
}
const APP="Okaeri Trip ガイド練習帳", title=t=>{document.title=t?t+"｜"+APP:APP};
const sampleNote=()=>Rec.live()?"":`<p class="sample">見本です。練習の記録はまだどこにも送られません。</p>`;
const keepNote=()=>Rec.saved()?"":`<p class="sample">この端末では、お名前と成績を残せません。開き直すと最初からになります。</p>`;
function lineNote(){
  if(!IN_LINE) return "";
  const u=new URL(location.href);u.searchParams.set("openExternalBrowser","1");
  return `<div class="notice"><p><b>LINEの中では、マイクとお手本の音声が使えません。</b>いつものブラウザで開いてください。</p><a class="linkbtn" href="${esc(u.href)}">ブラウザで開く</a></div>`;
}
function renderName(){
  const m=Rec.me();title("お名前");
  app().innerHTML=`${sampleNote()}${keepNote()}${lineNote()}<h1 tabindex="-1" data-head>Okaeri Trip ガイド練習帳</h1>
  <p class="lead">ツアーの案内を、場所ごとに英語で話して練習できます。最初にお名前を入れてください。</p>
  <form class="name" id="nameForm"><label for="nm">お名前（フルネーム）</label>
  <input id="nm" name="name" autocomplete="name" maxlength="40" required value="${esc(m?m.name:"")}">
  <p class="note">Okaeri Trip の公式LINEに送ったお名前と同じにしてください。</p>
  <p class="note">Okaeri Trip に届くのは、お名前、開いた日時、練習した場所と段階、言えたポイントの数、この端末を見分けるための番号です。話した声や文は Okaeri Trip には届きません。マイクを使うと、声を文字にするために、お使いのブラウザの会社（Apple や Google など）に声が送られることがあります。</p>
  <p class="err" id="nmErr" role="alert"></p>
  <div class="cta"><button class="btn accent">${m?"名前を直す":"練習をはじめる"}</button>${m?`<button type="button" class="btn ghost" id="nmBack">やめる</button>`:""}</div></form>`;
  $("nameForm").onsubmit=e=>{e.preventDefault();const v=$("nm").value.normalize("NFKC").replace(/\s+/g," ").trim();
    if(v.length<2){$("nmErr").textContent="お名前を入れてください。";return}
    Rec.setName(v);Rec.open();leave()};
  if($("nmBack"))$("nmBack").onclick=leave;
  function leave(){if((history.state||{}).view==="name"&&m)history.back();else{state.view="home";history.replaceState({view:"home"},"");render();top0()}}
}
function renderHome(){
  title("");
  app().innerHTML=`${sampleNote()}${keepNote()}${lineNote()}<h1 tabindex="-1" data-head>Okaeri Trip ガイド練習帳</h1>
  <p class="lead">練習するツアーを選んでください。場所ごとに、台本を見て → キーワードだけ → 何も見ないで、の順に英語で話します。大事なポイントを言えたかを自動で調べます。</p>
  <div class="tours">${TOURS.map(t=>`<button class="tourbtn" data-tour="${t.id}"><img src="img/${t.cover}.jpg" alt=""><b>${esc(t.name)}</b><small>${esc(t.time)}</small><small class="done">覚えた場所：${doneCount(t)} / ${t.spots.length}</small></button>`).join("")}</div>
  <div class="who"><span>${esc(Rec.me().name)} さん</span><button id="editName">名前を直す</button><span id="waiting"></span></div>
  <details class="credits"><summary>写真のクレジット</summary><ul>${CREDITS.map(c=>`<li>${esc(c.label)}：${esc(c.author)}（${esc(c.license)}）${c.page?` <a href="${esc(c.page)}">出典</a>`:""}</li>`).join("")}</ul></details>`;
  app().querySelectorAll("[data-tour]").forEach(b=>b.onclick=()=>{setTour(b.dataset.tour);go("list")});
  $("editName").onclick=()=>{setTour(null);go("name")};showWaiting();
}
/* まだ届いていない記録の数。届いたら消える */
function showWaiting(){const e=$("waiting");if(e){const n=Rec.waiting();e.textContent=n?`まだ届いていない記録：${n}件（つながったら送ります）`:""}}
addEventListener("rec",showWaiting);
function topBar(sel){
  title(TOUR.name+(sel==="route"?" ルート":""));
  return `<button class="back" data-home>← ツアーを選ぶ</button>
  <div class="top"><h1 tabindex="-1" data-head>${esc(TOUR.name)}</h1>
  <div class="tabs"><button aria-pressed="${sel==="list"}" data-go="list">練習</button><button aria-pressed="${sel==="route"}" data-go="route">ルート</button></div></div>`;
}
function bindTop(){
  app().querySelector("[data-home]").onclick=()=>go("home");
  app().querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
}
function renderList(){
  const rows=SPOTS.map((s,i)=>{const b=best[s.id]||{};
    const m=MODES.map(([k])=>`<span>${b[k]!=null?markOf(b[k])[0]:"–"}</span>`).join("");
    const say=["台本","キーワード","何も見ないで"].map((l,j)=>l+"："+(b[MODES[j][0]]!=null?b[MODES[j][0]]+"%":"まだ")).join("、");
    return `<button class="spotrow" data-spot="${i}"><span class="num">${i+1}</span><span class="sname"><span>${esc(s.name)}${s.extra?`<span class="tag">Viator版だけ</span>`:""}</span><small>${esc(s.title)}${s.extra?"":"・"+s.time}</small></span><span class="marks" aria-hidden="true">${m}</span><span class="sr">${say}</span></button>`}).join("");
  app().innerHTML=`${topBar("list")}
  <p class="lead">${esc(TOUR.lead)} 右の3つの印は、①台本 ②キーワード ③何も見ないで、のいちばん良い結果です。③が ◯ か ◎ になると「覚えた場所」に数えます。</p>
  <div class="cta"><button class="btn accent" id="rand">本番モード：ランダムに1か所</button></div>
  <div class="spots">${rows}</div>`;
  bindTop();
  app().querySelectorAll("[data-spot]").forEach(b=>b.onclick=()=>go("spot",{spot:+b.dataset.spot,mode:"script"}));
  $("rand").onclick=()=>go("spot",{spot:Math.floor(Math.random()*SPOTS.length),mode:"none"});
}
function renderRoute(){
  app().innerHTML=`${topBar("route")}
  <p class="lead">${esc(TOUR.en)}／${esc(TOUR.time)}。止まって話す場所と、次の場所への行き方です。</p>
  <ol class="route">${SPOTS.map((s,i)=>`<li><span class="num">${i+1}</span><div><b>${esc(s.name)}</b>（${s.extra?"Viator版だけ":s.time+"ごろ"}）<div class="where">話す場所：${esc(s.where)}</div><div class="walk">次へ：${esc(s.walk)}</div></div></li>`).join("")}</ol>
  <p class="note">${esc(TOUR.note)}</p>
  <p class="note">道順と時間は目安です。本番の前に一度歩いて確かめてください。</p>`;
  bindTop();
}
function renderSpot(){
  const s=here(), m=state.mode, ph=PHOTOS[s.id]||[];title(s.name);
  let script;
  if(m==="script") script=`<div class="script"><div class="en" lang="en">${esc(s.en)}</div>
    <button class="btn ghost" id="toggleJa">${state.showJa?"日本語をかくす":"日本語の意味を見る"}</button>
    ${state.showJa?`<div class="ja">${esc(s.ja)}</div>`:""}</div>`;
  else script=`<p class="hidden-note">${m==="keys"?"台本はかくしています。キーワードと写真だけ見て話してください。":"本番と同じです。台本もキーワードも出ません。"}</p>`;
  const keys=m==="none"?"":`<div><h3>キーワード</h3><div class="keys" style="margin-top:6px">${s.keys.map(k=>`<span class="key">${esc(k)}</span>`).join("")}</div></div>`;
  app().innerHTML=`<button class="back" id="back">← ${esc(TOUR.name)}</button>
  <div><div class="where">${state.spot+1} / ${SPOTS.length}・話す場所：${esc(s.where)}</div><h2 tabindex="-1" data-head>${esc(s.name)}　<span lang="en">${esc(s.title)}</span></h2></div>
  ${ph.length?`<div class="photos">${ph.map(p=>`<figure><img src="img/${p[0]}.jpg" alt="${esc(p[1])}"><figcaption>${esc(p[1])}</figcaption></figure>`).join("")}</div>`:""}
  <div class="modes" role="group" aria-label="練習の段階">${MODES.map(([k,l])=>`<button aria-pressed="${k===m}" data-mode="${k}">${l}</button>`).join("")}</div>
  ${keys}
  ${script}
  ${canSpeak&&m!=="none"?`<div class="cta"><button class="btn ghost" id="listen">${talking?"止める":"お手本を聞く"}</button></div>`:""}
  ${lineNote()}
  <div class="speak">
    <h3>あなたの番（英語で話す）</h3>
    <div class="cta">${canMic?`<button class="btn mic" id="mic"></button>`:""}<button class="btn ghost" id="clear">消す</button></div>
    <div class="partial" id="partial" lang="en"></div>
    <textarea id="said" lang="en" aria-label="話した英語" placeholder="${canMic?"マイクで話すと、ここに文字が入ります。":"キーボードのマイクで英語を話すか、打ってください。"}">${esc(state.text)}</textarea>
    <button class="btn accent" id="check">ポイントを言えたか調べる</button>
    <p class="err" id="err" role="alert">${esc(state.error)}</p>
    ${state.result?resultHtml(s,state.result):""}
  </div>
  <div class="cta">${state.spot>0?`<button class="btn ghost" id="prev">← 前の場所</button>`:""}${state.spot<SPOTS.length-1?`<button class="btn ghost" id="next">次の場所 →</button>`:""}</div>`;
  $("back").onclick=()=>go("list");
  app().querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{if(b.dataset.mode===state.mode)return;quiet();Object.assign(state,{mode:b.dataset.mode,text:"",result:null,error:""});
    history.replaceState({view:"spot",tour:TOUR.id,spot:state.spot,mode:state.mode},"");render();focusTo(`[data-mode="${state.mode}"]`)});
  if($("toggleJa"))$("toggleJa").onclick=()=>{state.showJa=!state.showJa;render();focusTo("#toggleJa")};
  if($("prev"))$("prev").onclick=()=>go("spot",{spot:state.spot-1});
  if($("next"))$("next").onclick=()=>go("spot",{spot:state.spot+1});
  $("said").oninput=e=>{state.text=e.target.value};
  $("clear").onclick=()=>{stopMic();state.text="";state.result=null;state.error="";render();focusTo("#clear")};
  $("check").onclick=check;
  if($("listen"))$("listen").onclick=toggleVoice;
  if($("mic"))$("mic").onclick=()=>listening?stopMic():startMic();
  app().querySelectorAll("[data-pt]").forEach(b=>b.onclick=()=>fixPoint(+b.dataset.pt));
  showMic();
}

/* ポイントのチェック */
const pct=(s,n)=>Math.round(n/s.points.length*100);
function resultHtml(s,r){
  const n=r.covered.length,[mk,cls]=markOf(pct(s,n));
  return `<div class="result" id="result" tabindex="-1" aria-live="polite">
    <div class="score"><span class="mark ${cls}">${mk}</span><span class="tally">${s.points.length}つのうち ${n}つ言えました</span><span class="where">${MODE_JA[state.mode]}</span></div>
    <div>${s.points.map((p,i)=>{const ok=r.covered.includes(i);return `<div class="pt"><button data-pt="${i}" aria-pressed="${ok}" aria-label="${esc(p[1])}：${ok?"言えた":"まだ"}">${ok?"○":"×"}</button><div>${esc(p[1])}${ok?"":`<small lang="en">${esc(p[0])}</small>`}</div></div>`}).join("")}</div>
    <p class="note">言葉を拾って調べているので、まちがえることがあります。言えたのに × のときは、× を押すと ○ に変わります。英語の正しさや発音は調べていません。</p>
  </div>`;
}
function check(){
  stopMic();stopVoice();const s=here(), said=state.text.trim();
  if(state.result&&state.result.said===said){toResult();return}   // 同じ文でもう一度押しても、回数は増やさない
  state.error="";state.result=null;
  if(said.split(/\s+/).length<5){state.error="もう少し話してから押してください（英語で5語以上）。";render();focusTo("#check");return}
  state.result={id:rid8(),said,covered:checkPoints(s.id,said)};
  saveResult();render();toResult();
}
function toResult(){const el=$("result");el.focus({preventScroll:true});el.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
}
const rid8=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36);
function fixPoint(i){const r=state.result;r.covered=r.covered.includes(i)?r.covered.filter(x=>x!==i):[...r.covered,i].sort((a,b)=>a-b);saveResult();render();app().querySelector(`[data-pt="${i}"]`).focus({preventScroll:true})}
/* ○×を直したら、同じ練習（try）の記録として送り直す。受け口では最後のものだけを数える */
function saveResult(){
  best=store.get("okaeri-practice-best",best);   // 別のタブの成績を消さないように読み直す
  const s=here(), r=state.result, v=pct(s,r.covered.length), b=best[s.id]||(best[s.id]={});
  if(r.before===undefined) r.before=b[state.mode]??null;
  b[state.mode]=r.before==null?v:Math.max(r.before,v);store.set("okaeri-practice-best",best);
  Rec.add({type:"practice",try:r.id,tour:TOUR.id,spot:s.id,mode:state.mode,ok:r.covered.length,all:s.points.length});
}

/* マイク：ブラウザの音声入力。止めるまで聞き続ける */
let rec=null, listening=false, pend="";   // pend：まだ確定していない、途中の文
function showMic(){const b=$("mic");if(b){b.dataset.on=String(listening);b.textContent=listening?"止める":state.result?"もう一度話す":"話す（マイク）"}if($("partial"))$("partial").textContent=pend}
function addText(t){if(!t)return;state.text=(state.text?state.text.trimEnd()+" ":"")+t;if($("said"))$("said").value=state.text}
function takePend(){const p=pend.trim();pend="";addText(p)}
function startMic(){
  stopVoice();state.error="";pend="";
  if(state.result){state.text="";state.result=null;render();focusTo("#mic")}   // 話し直すときは前の文を消す。足し算で「覚えた」にならないように
  if($("err"))$("err").textContent="";
  let idle=0;   // 何も聞こえないまま聞き直した回数
  const r=rec=new SR();listening=true;r.lang="en-US";r.interimResults=true;r.continuous=!ANDROID;   // Android は続けて聞くと同じ文が重なるので、1文ずつ聞き直す
  let done=0;
  r.onstart=()=>{done=0};
  r.onresult=e=>{if(rec!==r)return;pend="";idle=0;
    for(let i=done;i<e.results.length;i++){const t=e.results[i][0].transcript.trim();
      if(e.results[i].isFinal&&!pend){addText(t);done=i+1}else pend+=t+" "}
    showMic()};
  r.onerror=e=>{if(rec!==r||e.error==="no-speech"||e.error==="aborted")return;
    fail(e.error==="not-allowed"||e.error==="service-not-allowed"?"マイクが使えませんでした。ブラウザの設定でマイクを許可するか、キーボードのマイクで話してください。":"マイクがうまく動きませんでした。もう一度押すか、キーボードのマイクで話してください。")};
  r.onend=()=>{if(rec!==r)return;takePend();showMic();if(!listening){rec=null;return}
    if(++idle>8){fail("声が聞こえなかったので止めました。もう一度押すと続きから話せます。");return}
    setTimeout(()=>{if(rec===r&&listening)try{r.start()}catch(x){fail("マイクが止まりました。もう一度押してください。")}},200)};
  const fail=m=>{takePend();listening=false;rec=null;try{r.abort()}catch(x){}state.error=m;if($("err"))$("err").textContent=m;showMic()};
  try{r.start()}catch(x){fail("マイクを始められませんでした。もう一度押してください。")}
  showMic();
}
/* 止める：途中まで聞いた文も入れてから終わる。別の場所へ移ったあとに届いた文は捨てる */
function stopMic(){
  if(!rec)return;const r=rec;
  listening=false;rec=null;try{r.abort()}catch(x){}
  takePend();showMic();
}
/* お手本：スマホの読み上げ。長い文は途中で切れることがあるので1文ずつ */
let talking=0;
function stopVoice(){if(!canSpeak)return;talking=0;speechSynthesis.cancel();if($("listen"))$("listen").textContent="お手本を聞く"}
function toggleVoice(){
  if(talking){stopVoice();return}
  stopMic();speechSynthesis.cancel();
  const my=talking=Date.now(), v=speechSynthesis.getVoices().filter(x=>/^en[-_]US/i.test(x.lang));
  const voice=v.find(x=>/natural|premium|enhanced|samantha|google/i.test(x.name))||v[0];
  const parts=here().en.replace(/\(At the end\) /g,"").match(/[^.!?\n]+[.!?]*["”]?/g).map(x=>x.trim()).filter(x=>/[a-z0-9]/i.test(x));
  $("listen").textContent="止める";
  const next=i=>{if(talking!==my)return;if(i>=parts.length){stopVoice();return}
    const u=new SpeechSynthesisUtterance(parts[i]);u.lang="en-US";u.rate=.9;if(voice)u.voice=voice;window._utter=u;
    u.onend=()=>next(i+1);u.onerror=()=>{if(talking===my)stopVoice()};speechSynthesis.speak(u)};
  next(0);
}
if(canSpeak)speechSynthesis.getVoices();
addEventListener("pagehide",quiet);
document.addEventListener("visibilitychange",()=>{if(document.hidden)quiet()});

history.replaceState({view:"home"},"");
render();
if(Rec.me()) Rec.open();
