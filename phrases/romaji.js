/* 「漢字[よみ]」の文を、部品・よみ・ローマ字に変える */
(function(g){
const B={あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',を:'o',ん:'n',ゔ:'vu'};
const S={ゃ:'a',ゅ:'u',ょ:'o'}, F={ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o'}, M={a:'ā',i:'ī',u:'ū',e:'ē',o:'ō'};
const hira=s=>s.replace(/[ァ-ヴ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
function kana(s){
  s=hira(s);let o='';
  for(let i=0;i<s.length;i++){
    const c=s[i],n=s[i+1];let r;
    if(c==='っ'){o+='*';continue}
    if(c==='ー'){o=o.replace(/[aiueo]$/,v=>M[v]);continue}
    if(B[c]===undefined){o+=c;continue}
    r=B[c];
    if(S[n]){r=/^(sh|ch|j)/.test(r)?r.slice(0,-1)+S[n]:r.slice(0,-1)+'y'+S[n];i++}
    else if(F[n]){r=(c==='う'?'w':r.slice(0,-1))+F[n];i++}
    if(o.endsWith('*'))o=o.slice(0,-1)+(r.startsWith('ch')?'t':r[0]);
    if(/n$/.test(o)&&s[i-(S[n]||F[n]?2:1)]==='ん'&&/^[aiueoy]/.test(r))o+="'";
    if(/^[aiueo]$/.test(r)){
      const p=o.slice(-1);
      if((p==='o'&&(c==='う'||c==='お'))||(p==='u'&&c==='う')||(p==='a'&&c==='あ')||(p==='e'&&c==='え')){o=o.slice(0,-1)+M[p];continue}
    }
    o+=r;
  }
  return o.replace('*','');
}
const RE=/([一-龯々〇A-Za-z\-]+)\[([^\]]+)\]/g;
function parts(s){ // [{t,r?}]
  const out=[];let k=0,m;RE.lastIndex=0;
  while(m=RE.exec(s)){if(m.index>k)out.push({t:s.slice(k,m.index)});out.push({t:m[1],r:m[2]});k=RE.lastIndex}
  if(k<s.length)out.push({t:s.slice(k)});
  return out;
}
const plain=s=>s.replace(RE,'$1').replace(/ /g,'');
const yomi=s=>s.replace(RE,'$2').replace(/ /g,'');
function romaji(s){
  return s.trim().split(/ +/).map(w=>{
    if(w==='は')return 'wa';if(w==='こんにちは')return 'konnichiwa';if(w==='こんばんは')return 'konbanwa';if(w==='へ')return 'e';
    // 「写真[しゃしん]を」のように、くっついた助詞の「を」「の」は離す
    const y=w.replace(RE,'$2');
    const m=y.match(/^(.+)(を)(.*)$/);
    if(m)return [kana(m[1]),'o',kana(m[3])].filter(Boolean).join(' ');
    return kana(y);
  }).join(' ').trim();
}
g.JP={parts,plain,yomi,romaji};
})(typeof window==='undefined'?globalThis:window);
