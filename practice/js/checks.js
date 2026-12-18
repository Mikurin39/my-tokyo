/* 場所ごとの「大事なポイント」を言えたかの決まり。points と同じ順番。
   " & " は「どちらも必要」、"|" は「どれか1つ」。言葉の頭が合えばよい（memor → memory, memories）。
   数字は、nineteen forty-six と聞き取られても 1946 に直してから調べる。 */
window.CHECKS={
i1:["memor|nostalgi & alley|lane|street","1946|after the war|black market|illegal market|after world war|war ended","organ|offal|flour|innards|intestine|insides|guts|liver|motsu|wheat","60|few seats|several seats|only a few|few chairs|several chairs|small place|small shop|small bar|tiny bar|tiny shop|tiny place","photo|picture|camera & ask me|ask first|please ask|asking|permission|check with|rule|do not take|no photo|tell me"],
i2:["negima|green onion|spring onion|leek|meatball|chicken ball|tsukune|chicken skin|kawa","salt|shio|tare|sweet sauce|soy sauce|sweet soy","otoshi|seat charge|small dish|table charge|cover charge|table fee|seat fee|appetizer|starter","2 drink|first 2|2 free|2 beer|included & drink","kanpai|cheers|campai|kampai|compai|come pie|can pie|toast","which|would you like|what would|like to try|choose|do you want|do you like|pick 1|you like"],
i3:["2021","3d|3 d|curve|curving|bend|bent|l shape","15 min|every 15|quarter|4 times","picture|photo|camera|video|3 2 1|film it|your phone|count down|countdown|get ready"],
i4:["stand up|standing|means stand|is stand","liquor|sake shop|sake store|alcohol shop|alcohol store|kaku","quick|small plate|small dish|snack|1 drink|little food|tapas|short time","bag|backpack|luggage|make space|little space|make room|tight|narrow|crowded|under the table"],
i5:["kabuki & theater for|theatre for|kabuki theat|plan|wanted to","never built|not built|was not|not build|not happen|only the name|name stay|kept the name|cancel|no theater","restaurant|bars|cinema|movie|neon|nightlife|club|entertainment","not follow|do not go with|tout|cheap drink|stranger|keep walking|ignore"],
i6:["2015|toho","12 met|40 feet|39 feet","50 met|1954|first godzilla|first movie|original","roar|every hour|each hour|once an hour|scream|8 p|loud sound"],
i7:["flower|blossom","1590|tokugawa|ieyasu|before edo|before the shogun|older than|400 year|first shogun","protect|guard|keeps shinjuku|watches over|safe|takes care","bow & clap"],
i8:["200|tiny bar|small bar","black market|illegal market|after the war|after world war|moved|move here|relocat","writer|actor|film director|film maker|filmmaker|director|artist|author|novelist|make movies","private|permission|no photo|not take|not film|not use|ask & photo|private|permission|picture|film|camera"],
i9:["seat charge|table charge|cover charge|cover fee|seat fee|entrance fee|included","photo|picture|camera|filming","1 or 2|1 drink|2 drink|couple of drinks|next person|give|stay too long|stay long","station|sanchome|show you the way|subway|train","thank|okaeri|goodbye|good bye|see you|good night"],
b1:["okamoto|taro|30 met|30 m","atomic|bomb|nuclear|hiroshima","hope|overcome|message|get over|stay positive|keep living","mexico|2003|was lost|got lost|missing|was found|disappear","2008|18 year"],
b2:["car|traffic & stop|wait|red|every direction|all direction|all sides|same time|diagonal","3000|1000|thousand","bump|hit|crash|collide|run into|touch","watch|video|film|take a look|photo|lets see"],
b3:["akita|1923","professor|ueno|owner|teacher","1925|suddenly|professor died|owner died|passed away|death|not come home|stroke|he died at","waited|waiting|kept coming|10 year|9 year|every day|every evening|decade|came back to|came back every","1934|1948|first statue|second statue|2nd statue|todays statue|first 1|second 1|2nd 1|new statue|still alive"],
b4:["meet at|meet on|meet in|meet you|well meet|we will meet|other side|opposite side|across the street|tsutaya|wait for you","flag|follow me|stay with me|close to me","stop in|do not stop|not stop|no stopping|stand still|middle","blink|flash|keep moving|keep walking|hurry|walk quickly"],
b5:["young|teen|student","basketball|basket street","octopus|osaka","very hot|super hot|so hot|is hot|its hot|really hot|hot inside|burn|careful","alcohol|drink|drinking & street|outside|road|6 p|after 6|not allowed|banned"],
b6:["2020|19 place|19 rest|19 shop","hokkaido|okinawa|all over japan|part of japan|whole country|many regions|north to south","share|sharing|in the middle|same plate","itadaki|before we eat|before eating|before meal|eat a ducky","can not eat|allerg|not eat|any food|vegetarian|dietary|do not like"],
b7:["roof|rooftop|on top of|4th floor|fourth floor","1953|on the ground|street level|ground level","skate|climb|sand|volleyball|boulder","2020|reopen|renew|renovat","no alcohol|not drink|no drink|alcohol|drinking & night|not|no|after"],
b8:["drunk|love drinking|loves drinking|likes drinking|like drinking|loves to drink|likes to drink|drinker|loves alcohol|likes alcohol|drinks a lot|drink a lot","1950|stall|food cart|moved here|move here","40|tiny bar|little bar|small bar|4 to 8|8 seat|few seats","voice|quiet|loud|noisy|photo|picture|camera","table charge|seat charge|seat fee|cover charge|included|starter|already paid","thank|goodbye|good bye|okaeri|station|see you"],
d1:["nickname|call it shimokita|calls it shimokita|call this|for short|say shimokita", "farm|1927|field|countryside|village", "2nd coolest|second coolest|2nd most|second most|time out|coolest|number 2|magazine", "setagaya|daita|1.6|mile|next station|kilometer|km", "clothes|music|anime & like|love|into|interest|enjoy|prefer"],
d2:["1986|nagoya|play in|playable|bookstore|book store", "mix|all kinds|everything|together", "gacha|capsule|turn the handle|surprise toy|toy machine", "kawaii|means cute|is cute", "12 minute|meet at|meet here|meet in|entrance|door|gather"],
d3:["festival|october|curry town|town of curry|famous for curry|known for curry", "india|brit|england|uk|meiji|150", "soup curry|sapporo|hokkaido", "2001|10 hour|ten hour|bone|pork|beef", "1 to 100|100|level|spic|mild|how hot", "kore|kudasai|itadaki", "allerg|can not eat|not eat|vegetarian|dietary"],
d4:["1967|ochanomizu|first shop|first store", "popular again|2025|37|highest|came back|coming back|vinyl", "obi|strip|paper|band|belt", "city pop|1970|1980|70s|80s|seventies|eighties", "gentl|careful|softly|same place|put back|put them back|return"],
d5:["furugi|furu|old cloth|used cloth|second hand|2nd hand|means vintage", "1000|cheap|less than 1000|affordable", "size|sizes", "shichaku|try on|try it on|try this on|trying on", "ikura|how much|price", "15 minute|meet at|meet here|meet in|door|entrance|gather"],
d6:["used to run|train ran|train line|railway|odakyu|tracks were|old track|train used", "2013|underground|under the ground|tunnel", "senro|1.7|kilometer|km|new street", "2020|live upstairs|live above|owners live|small shop", "bonus|joke|album", "restroom|toilet|bathroom|photo|picture|sit"],
d7:["white beard|beard|shiro hige|shirohige", "totoro|my neighbor|forest spirit|ghibli", "sell out|sold out|small number|limited|run out", "700|cash|money|coin", "ask & staff|first|permission & photo|picture|camera", "oishii|delicious|tasty"],
d8:["thank", "daita|4 minute|four minute|10 minute|ten minute", "kawaii|kudasai|ikura|oishii|review", "recommend|favorite|favourite|tips|ideas|where to eat|where to go", "okaeri"],
m1:["shinto|buddhis","torii|tory|tori|gate & god|world|line|border|holy|sacred|entrance","bow|side|center|centre|middle","1920|for emperor|for the emperor|emperor meiji|100 year"],
m2:["made this forest|made by|made the forest|man made|artificial|planted|not a natural|not natural","100000|tree & gift|gave|donat|sent|all over|all around","110000|volunteer|young people|young men","150|future|natural forest"],
m3:["brewer|gift|offer|donat|give|all over japan|sake maker|sake compan","empty|decorat|display|nothing inside|no sake","burgundy|france|french|wine","western|european|foreign|emperor|meiji & wine|food|culture|clothes"],
m4:["12 met|40 feet|39 feet","largest|biggest|bigger|number 1 & wood|torii","taiwan|1500|cypress","lightning|thunder|1975|1966"],
m5:["left hand|right hand|left|wash|rinse|clean & hand|right","ladle|not drink|lips|scoop|touch & mouth|lips|ladle|drink","bow & clap","any coin|any amount|anything is|5 yen|1 yen|coin","no photo|no picture|not take|not use|photo|picture|camera & front|not|no"],
m6:["2 & tree|rope|husband|wife|couple|married","no good|no bad|no lucky|not say|not tell|it does not|not get bad|not have good|not have bad|good or bad","poem|waka|written by","english|translat"],
m7:["350|kawaii|cute|teen|young|student","1970|70s|seventies|50 year","roll|cone|cream|fruit|wrap","near the shop|no thank|not follow|tout|crowded|in front of|before you walk|ignore|not eat and walk|not walk"],
m8:["1927|100 year","asia|first subway|1st subway|oldest subway","32|no transfer|last stop|without chang|not change|end of the line|half an hour|direct","quiet|phone|backpack|manner|loud|softly|no calls"],
m9:["wind|fujin|raijin|god of thunder|thunder god","700|4 met|3.9","1960|panasonic|rebuil|built again","dragon"],
m10:["250|87|90 shop","1600|cleaned|17th century|started|300 year","ningyo|cake|manju|bun|red bean|bean","while walking|while eating|walk and eat|eat and walk|in front of|not eat|not walk|stop and eat|at the shop"],
m11:["sandal|waraji|shoe|straw & 4.5|500|big|giant|huge|met","spirit|ghost|demon|devil|evil|run away|bad things","yamagata|10 year|north|decade","pagoda|5 story|5 floor|53|1973"],
m12:["628|fish|brother|1400 year","smoke|incense","no clap|not clap|never clap|without clap|no need to clap|not need to clap|not have to clap","30 percent|30%|30 %|bad luck|unlucky|tie"],
m13:["tempura|soba|eel|hungry|lunch|ramen|noodle|recommend|should eat","sumida|river|skytree|sky tree","favorite|favourite|group photo|picture|photo|selfie|like the most|best part","thank|okaeri"]
};
(function(){
const ONE={zero:0,oh:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19};
const TEN={twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
function wordsToNumbers(t){
  const out=[];let cur=null,total=0,last="";       // cur: いま読んでいる数
  const flush=()=>{if(cur!==null){out.push(String(total+cur))}cur=null;total=0;last=""};
  for(const w of t.split(" ")){
    if(w in TEN){if(cur===null){cur=TEN[w]}else if(last==="big"){cur+=TEN[w]}else if(cur>0&&cur<=20&&total===0){cur=cur*100+TEN[w]}else{flush();cur=TEN[w]}last="ten"}
    else if(w in ONE){const n=ONE[w];if(cur===null)cur=n;else if(last==="ten"&&n<10)cur+=n;else if(last==="big")cur+=n;else if((cur===19||cur===20)&&total===0&&n>=10)cur=cur*100+n;else{flush();cur=n}last="one"}
    else if(w==="hundred"){cur=(cur===null?1:cur)*100;last="big"}
    else if(w==="thousand"){total+=(cur===null?1:cur)*1000;cur=0;last="big"}
    else if(w==="and"&&last==="big"){/* two hundred and five */}
    else{flush();out.push(w)}
  }
  flush();return out.join(" ");
}
function normalize(t){
  t=String(t||"").toLowerCase().replace(/[’‘`]/g,"'").replace(/(\d),(?=\d{3})/g,"$1").replace(/(\d):00/g,"$1").replace(/\b(\d{1,3}) thousand\b/g,(m,n)=>n*1000)
    .replace(/\b(can't|cannot)\b/g,"can not").replace(/\bwon't\b/g,"will not").replace(/n't\b/g," not")
    .replace(/[^a-z0-9.%' -]/g," ").replace(/\.(?!\d)/g," ").replace(/-/g," ").replace(/'/g,"").replace(/\s+/g," ").trim();
  return wordsToNumbers(t);
}
const SHORT=new Set(["no","not","car","red","hit","bar","hot","uk"]);   // 頭の一致だと now や carpet まで拾う短い言葉
function rule(r){return r.split(" & ").map(g=>new RegExp(g.split("|").map(x=>{x=normalizeRule(x);return "(?:^| )"+x.replace(/[.*+?^${}()[\]\\]/g,"\\$&")+(/^\d+$/.test(x)?"(?![0-9])":SHORT.has(x)?"s?(?![a-z])":"")}).join("|")))}
function normalizeRule(x){return x.trim().toLowerCase().replace(/-/g," ")}
/* 言えたポイントの番号を返す */
window.checkPoints=function(id,text){
  const t=normalize(text);
  return (CHECKS[id]||[]).map((r,i)=>rule(r).every(x=>x.test(t))?i:-1).filter(i=>i>=0);
};
window.normalizeSpeech=normalize;
})();
