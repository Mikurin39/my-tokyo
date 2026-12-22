(() => {
  const LANGS = { en: "English", "zh-Hant": "繁體中文", "zh-Hans": "简体中文", ko: "한국어", fr: "Français" };
  const UI = {
    en: { pick: "Choose a topic", all: "Phrases", mine: "My list", empty: "Nothing saved yet. Tap Save under any phrase and it will be kept here.", practice: "Practice", phint: "Read the meaning, say it in Japanese, then check.", reveal: "Show the Japanese", again: "Again", got: "Got it", done: "You’ve been through them all.", redo: "Practice again", back: "Back to My list", known: "Remembered", added: "Saved to My list", removed: "Removed from My list", undo: "Undo", remove: "Remove", title: "Japanese phrases you can swap", h1: "Change one word and it’s your sentence.", lead: "The dark box is the part you can change. Tap a word below it.", listen: "Listen", save: "Save", saved: "Saved", type: "Or type your own", nosave: "Saved only until you close this page. Your browser blocks storage.", novoice: "Can’t play Japanese audio here. Try Safari or Chrome, or add a Japanese voice in your phone’s settings.", nav: "Topics", foot: "Made by Okaeri Trip. We run small guided tours in Tokyo.", tours: "See our tours", ig: "Instagram", changeable: "change this word" },
    "zh-Hant": { pick: "選擇主題", all: "例句", mine: "我的單字本", empty: "還沒有收藏。點句子下方的「收藏」，就會放在這裡。", practice: "背誦練習", phint: "看著意思，試著用日文說出來，再看答案。", reveal: "看日文", again: "再練一次", got: "記住了", done: "全部練習完了。", redo: "重新練習", back: "回到單字本", known: "已記住", added: "已加入單字本", removed: "已從單字本移除", undo: "復原", remove: "移除", title: "換一個詞就能用的日文", h1: "換一個詞，就是你要說的話。", lead: "深色方塊是可以替換的部分。點下面的詞試試看。", listen: "播放", save: "收藏", saved: "已收藏", type: "或自己輸入", nosave: "只會保留到關閉此頁為止，瀏覽器不允許儲存。", novoice: "這裡無法播放日文語音。請改用 Safari 或 Chrome，或在手機設定中加入日文語音。", nav: "主題", foot: "由 Okaeri Trip 製作。我們在東京提供小團導覽。", tours: "看看我們的行程", ig: "Instagram", changeable: "可替換" },
    "zh-Hans": { pick: "选择主题", all: "例句", mine: "我的生词本", empty: "还没有收藏。点句子下方的“收藏”，就会放在这里。", practice: "背诵练习", phint: "看着意思，试着用日语说出来，再看答案。", reveal: "看日语", again: "再练一次", got: "记住了", done: "全部练习完了。", redo: "重新练习", back: "回到生词本", known: "已记住", added: "已加入生词本", removed: "已从生词本移除", undo: "撤销", remove: "移除", title: "换一个词就能用的日语", h1: "换一个词，就是你要说的话。", lead: "深色方块是可以替换的部分。点下面的词试试看。", listen: "播放", save: "收藏", saved: "已收藏", type: "或自己输入", nosave: "只会保留到关闭此页为止，浏览器不允许存储。", novoice: "这里无法播放日语语音。请改用 Safari 或 Chrome，或在手机设置中添加日语语音。", nav: "主题", foot: "由 Okaeri Trip 制作。我们在东京提供小团导览。", tours: "看看我们的行程", ig: "Instagram", changeable: "可替换" },
    ko: { pick: "주제 고르기", all: "표현", mine: "내 단어장", empty: "아직 저장한 표현이 없어요. 표현 아래의 ‘저장’을 누르면 여기에 모여요.", practice: "외우기", phint: "뜻을 보고 일본어로 말해 본 다음 확인해 보세요.", reveal: "일본어 보기", again: "다시 볼래요", got: "외웠어요", done: "끝까지 다 봤어요.", redo: "다시 연습하기", back: "내 단어장으로", known: "외운 표현", added: "내 단어장에 저장했어요", removed: "내 단어장에서 뺐어요", undo: "되돌리기", remove: "빼기", title: "단어만 바꿔 쓰는 일본어", h1: "단어 하나만 바꾸면 내 문장이 돼요.", lead: "진한 칸이 바꿀 수 있는 부분이에요. 아래 단어를 눌러 보세요.", listen: "듣기", save: "저장", saved: "저장됨", type: "직접 입력하기", nosave: "브라우저가 저장을 막고 있어서 페이지를 닫으면 사라져요.", novoice: "여기서는 일본어 음성을 재생할 수 없어요. Safari나 Chrome에서 열거나, 휴대폰 설정에서 일본어 음성을 추가해 주세요.", nav: "주제", foot: "Okaeri Trip이 만들었어요. 도쿄에서 소규모 가이드 투어를 하고 있어요.", tours: "투어 보기", ig: "Instagram", changeable: "바꿀 수 있는 단어" },
    fr: { pick: "Thèmes", all: "Phrases", mine: "Ma liste", empty: "Rien ici pour l’instant. Touchez « Garder » sous une phrase pour la retrouver ici.", practice: "M’entraîner", phint: "Lisez le sens, dites la phrase en japonais, puis vérifiez.", reveal: "Voir le japonais", again: "À revoir", got: "Je la sais", done: "Vous avez tout revu.", redo: "Recommencer", back: "Retour à ma liste", known: "Apprise", added: "Ajoutée à Ma liste", removed: "Retirée de Ma liste", undo: "Annuler", remove: "Retirer", title: "Le japonais, un mot à la fois", h1: "Changez un mot, la phrase est à vous.", lead: "La case foncée est la partie à changer. Touchez un mot en dessous.", listen: "Écouter", save: "Garder", saved: "Gardée", type: "Ou écrivez le vôtre", nosave: "Gardée seulement jusqu’à la fermeture de la page : le navigateur bloque l’enregistrement.", novoice: "Impossible de lire le japonais ici. Essayez Safari ou Chrome, ou ajoutez une voix japonaise dans les réglages du téléphone.", nav: "Thèmes", foot: "Créé par Okaeri Trip. Nous proposons des visites guidées en petit groupe à Tokyo.", tours: "Voir nos visites", ig: "Instagram", changeable: "mot à changer" }
  };
  const TRIM = { fr: { where: /^(est|sont) /, howmuch: /^(coûtent|coûte) /, go: /^(à |au )/, getto: /^à (la |l’)?/, train: /^à (la |l’)?/, from: /^(du |des |de |d’)/, allergy: /^(aux |au |à )/, cannoteat: /^de /, hurts: /^(à la |aux |au )/ } };
  const YOMI = /一日券\[|辛\[|[一二三四五]人\[|[一二三四]\[|生\[なま|行\[い\]き$|名様\[|[A-Za-z]\[/;
  const COUNT = {
    en: { n: ["One", "Two", "Three", "Four"], w: { beer: "beers", coffee: "coffees", tea: "teas", "rice ball": "rice balls", "ice cream": "ice creams" }, f: (i, x, s) => `${s.n[i]} ${i ? s.w[x] : x}, please.` },
    fr: { n: ["Un", "Deux", "Trois", "Quatre"], f: (i, x, s) => `${!i && /bière|glace/.test(x) ? "Une" : s.n[i]} ${x}${i ? "s" : ""}, s’il vous plaît.` },
    ko: { n: ["한", "두", "세", "네"], f: (i, x, s, w) => `${x} ${s.n[i]} ${w < 3 ? "잔" : "개"} 주세요.` },
    "zh-Hant": { n: ["一", "兩", "三", "四"], f: (i, x, s, w) => `請給我${s.n[i]}${w < 3 ? "杯" : "個"}${x}。` },
    "zh-Hans": { n: ["一", "两", "三", "四"], f: (i, x, s, w) => `请给我${s.n[i]}${w < 3 ? "杯" : "个"}${x}。` }
  };
  const mask = (...a) => a.forEach((e) => {
    e.dataset.clarityMask = "true";
  });
  const $ = (s) => document.querySelector(s), el = (t, c, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) e.textContent = x;
    return e;
  };
  const store = { get(k, d) {
    var _a;
    try {
      return (_a = JSON.parse(localStorage.getItem(k))) != null ? _a : d;
    } catch {
      return d;
    }
  }, set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch {
      return false;
    }
  } };
  const items = {};
  PHRASES.forEach((s) => s.items.forEach((p, i) => {
    p.key = p.id || s.id + "-" + JP.plain(p.ja);
    items[p.key] = p;
  }));
  const state = {};
  const st = (p) => {
    var _a, _b;
    return (_b = state[_a = p.key]) != null ? _b : state[_a] = { sel: (p.slots || []).map(() => 0), own: "" };
  };
  const KEY = "okaeri_phrases_saved";
  function load() {
    const raw = store.get(KEY, []);
    if (!Array.isArray(raw)) return [];
    return raw.map((x) => {
      const p = x && Object.prototype.hasOwnProperty.call(items, x.k) && items[x.k];
      if (!p || !Array.isArray(x.w)) return null;
      const slots = p.slots || [], own = typeof x.own === "string" ? x.own.slice(0, 30) : "";
      if (x.w.length !== slots.length) return null;
      const sel = x.w.map((w, i) => w === null ? p.own && i === 0 && own ? -1 : null : slots[i].findIndex((o) => JP.plain(o.ja) === w));
      return sel.some((n, i) => n === null || n === -1 && x.w[i] !== null) ? null : { k: x.k, sel, own, d: x.d ? 1 : 0 };
    }).filter(Boolean);
  }
  const keep = () => store.set(KEY, saved.map((x) => ({ k: x.k, w: x.sel.map((n, i) => n === -1 ? null : JP.plain(items[x.k].slots[i][n].ja)), own: x.own, d: x.d ? 1 : 0 })));
  let saved = load();
  const has = (l) => Object.prototype.hasOwnProperty.call(LANGS, l);
  function pickLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (has(q)) return q;
    let s;
    try {
      s = localStorage.getItem("okaeri_phrases_lang") || localStorage.getItem("mytokyo_lang");
    } catch {
    }
    if (has(s)) return s;
    for (const n of navigator.languages || [navigator.language || "en"]) {
      if (/^zh/i.test(n)) return /hant|tw|hk|mo/i.test(n) ? "zh-Hant" : "zh-Hans";
      const c = n.slice(0, 2);
      if (has(c)) return c;
    }
    return "en";
  }
  let lang = pickLang();
  const T = (o) => o[lang];
  const slotJa = (p, s, i) => s.sel[i] === -1 ? s.own.replace(/ +/g, " ") || "…" : p.slots[i][s.sel[i]].ja;
  const cell = (c) => c.split(" ~ ")[0];
  function slotT(p, s, i) {
    if (s.sel[i] === -1) {
      const v = s.own || "…";
      return lang === "fr" ? p.ownFr.replace("{v}", () => v) : v;
    }
    return cell(T(p.slots[i][s.sel[i]].t));
  }
  function label(p, o) {
    var _a;
    const c = T(o.t).split(" ~ ");
    return c[1] || (((_a = TRIM[lang]) == null ? void 0 : _a[p.id]) ? c[0].replace(TRIM[lang][p.id], "") : c[0]);
  }
  function josa(w, pair) {
    const [a, b] = pair.split("/"), c = w.replace(/ ?\(.*\)$/, "").slice(-1).charCodeAt(0);
    if (c < 44032 || c > 55203) return `${a}(${b})`;
    return (c - 44032) % 28 ? a : b;
  }
  function fill(tpl, words, own) {
    const hide = (w) => own ? w.split(own).join("") : w;
    for (let i = words.length - 1; i >= 0; i--)
      tpl = tpl.replace(new RegExp(`\\{${i}\\}(?:\\(([가-힣]+/[가-힣]+)\\))?`, "g"), (_, j) => hide(words[i]) + (j ? josa(words[i], j) : ""));
    const notes = [];
    tpl = tpl.replace(/ ?[(（]([^()（）]*(?:map|carte|지도|地圖|地图|point|endroit)[^()（）]*)[)）]/g, (_, n) => {
      notes.push(n);
      return "";
    });
    tpl = tpl.replace(/^./, (c) => c.toUpperCase());
    tpl = tpl.replace("도와 주", "도와주");
    return (tpl + (notes.length ? /^zh/.test(lang) ? `（${notes[0]}）` : ` (${notes[0]})` : "")).split("").join(own || "");
  }
  function meaning(p, s) {
    if (!p.slots) return T(p.t);
    if (p.count) {
      const c = COUNT[lang];
      return c.f(s.sel[1], T(p.slots[0][s.sel[0]].t), c, s.sel[0]);
    }
    return fill(T(p.t), p.slots.map((_, i) => slotT(p, s, i)), s.sel.includes(-1) ? s.own : "");
  }
  function frame(p) {
    const s = { sel: p.slots.map(() => 0), own: "" };
    if (p.count) {
      const c = COUNT[lang], x = c.f(1, "§", { ...c, w: { "§": "…" } }, 9);
      return x.replace("§s", "…").replace("§", "…");
    }
    let t = T(p.t);
    const k = p.id === "isthis" ? [slotT(p, s, 0), "…"] : p.slots.map(() => "…");
    if (lang === "ko") t = t.replace(/\(([^)/]+\/[^)]+)\)/g, (_, j) => j === "이에요/예요" ? "예요" : "을(를)이(가)은(는)".includes(j[0] + "(") ? j.replace("/", "(") + ")" : j);
    if (lang === "fr" && p.id === "from") t = "Je viens de {0}.";
    if (lang === "zh-Hans" || lang === "zh-Hant") {
      if (p.id === "until") t = "{0}" + T(p.k) + "？";
    }
    return fill(t, k).replace(/…( ?…)+/g, "…").replace(/….$/, (m) => /[.。]$/.test(m) ? "…" : m);
  }
  const fullJa = (p, s) => p.ja.replace(/\{(\d)\}/g, (_, i) => slotJa(p, s, i));
  const end = (p) => /か$/.test(p.ja) ? "？" : p.slots || /です$|ます$|ません$|ました$|ください$/.test(p.ja) ? "。" : "";
  function ruby(host, s) {
    for (const x of JP.parts(s)) {
      if (x.r) {
        const r = el("ruby", null, x.t);
        r.append(el("rt", null, x.r));
        host.append(r);
      } else host.append(x.t.replace(/ /g, ""));
    }
  }
  function sentence(host, p, s, blank) {
    host.textContent = "";
    host.lang = "ja";
    const PART = /^(は|が|を|に|で|の|へ|と|も|か|です|まで|から|円\[えん\]|ます|たい|ん|な)$/;
    let prev = null;
    p.ja.split(/(\{\d\})/).filter(Boolean).forEach((b) => {
      const m = b.match(/^\{(\d)\}$/);
      if (!m) {
        b.trim().split(" ").forEach((w2) => {
          if (PART.test(w2) && prev) ruby(prev, w2);
          else {
            prev = el("span", "w");
            ruby(prev, w2);
            host.append(prev);
          }
        });
        return;
      }
      const i = +m[1], hold = blank && !(p.id === "isthis" && i === 0);
      const c = el("span", "slot" + (hold ? " empty" : ""));
      c.dataset.i = i;
      const w = el("span", "roll");
      hold ? w.append("〇〇") : ruby(w, slotJa(p, s, i));
      c.append(w);
      prev = el("span", "w");
      prev.append(c);
      host.append(prev);
      const len = JP.plain(slotJa(p, s, i)).length;
      if (!hold && len > 8) prev.classList.add("long");
      if (!hold && len > 5) prev.classList.add("mid");
    });
    if (end(p)) prev.append(end(p));
  }
  function roma(host, p, s) {
    host.textContent = "";
    host.lang = "ja-Latn";
    p.ja.split(/(\{\d\})/).filter(Boolean).forEach((b) => {
      const m = b.match(/^\{(\d)\}$/);
      if (m) host.append(el("b", null, s.sel[+m[1]] === -1 && /[一-龯]/.test(s.own) ? s.own : JP.romaji(slotJa(p, s, +m[1])).replace(/\u2005/g, " ")));
      else host.append((/^ /.test(b) ? " " : "") + JP.romaji(b) + (/ $/.test(b) ? " " : ""));
    });
    if (/か$/.test(p.ja)) host.append("?");
  }
  let voice, toastT, startT;
  const synth = window.speechSynthesis;
  function voices() {
    let v = [];
    try {
      v = synth.getVoices() || [];
    } catch {
    }
    voice = v.find((x) => /^ja/i.test(x.lang) && /Kyoko|O-Ren|Google|Nanami/.test(x.name)) || v.find((x) => /^ja/i.test(x.lang));
    return v;
  }
  if (synth) {
    voices();
    try {
      synth.addEventListener("voiceschanged", voices);
    } catch {
    }
  }
  function toast(t, undo) {
    const e = $("#toast");
    e.textContent = t;
    if (undo) {
      const b = el("button", null, UI[lang].undo);
      b.onclick = () => {
        e.classList.remove("on");
        undo();
      };
      e.append(b);
    }
    e.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(() => e.classList.remove("on"), undo ? 7e3 : t.length > 40 ? 6e3 : 2500);
  }
  function speak(p, s) {
    const no = () => {
      clearTimeout(startT);
      toast(UI[lang].novoice);
    };
    if (!synth || !window.SpeechSynthesisUtterance) return no();
    const v = voices();
    if (v.length && !voice) return no();
    const read = (x) => YOMI.test(x) ? JP.yomi(x) : JP.plain(x);
    try {
      synth.cancel();
      clearTimeout(startT);
      const u = new SpeechSynthesisUtterance(p.ja.split(/(\{\d\})/).map((b) => {
        const m = b.match(/^\{(\d)\}$/);
        return read(m ? slotJa(p, s, +m[1]) : b);
      }).join("") + end(p));
      u.lang = "ja-JP";
      u.rate = 0.85;
      if (voice) u.voice = voice;
      const t0 = Date.now();
      let on = false;
      u.onstart = () => {
        on = true;
        clearTimeout(startT);
        $("#toast").classList.remove("on");
      };
      u.onend = () => {
        if (!on && Date.now() - t0 < 150) no();
        else clearTimeout(startT);
      };
      u.onerror = (e) => {
        if (!/interrupted|canceled/.test(e.error)) no();
      };
      window.__u = u;
      synth.speak(u);
      startT = setTimeout(() => {
        if (!synth.speaking) no();
      }, 3e3);
    } catch {
      no();
    }
  }
  const same = (a, b) => a.k === b.k && JSON.stringify(a.sel) === JSON.stringify(b.sel) && (a.own || "") === (b.own || "");
  const snap = (p, s) => ({ k: p.key, sel: [...s.sel], own: s.sel.includes(-1) ? s.own : "" });
  const MARK = '<svg viewBox="0 0 16 20" width="13" height="16" aria-hidden="true"><path d="M2 1.5h12v16.2l-6-4.4-6 4.4z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  function changed() {
    const ok = keep();
    document.querySelectorAll(".act").forEach((e) => e.sync && e.sync());
    tabs();
    return ok;
  }
  function actions(p, s) {
    const u = UI[lang], d = el("div", "act"), a = el("button", "main", u.listen), c = el("button", "save");
    a.onclick = () => speak(p, s);
    d.sync = () => {
      const on = saved.some((x) => same(x, snap(p, s)));
      c.innerHTML = MARK;
      c.append(el("span", null, on ? u.saved : u.save));
      c.setAttribute("aria-pressed", on);
      [a, c].forEach((x) => x.setAttribute("aria-label", x.textContent + ": " + JP.plain(fullJa(p, { ...s, own: "" }))));
    };
    c.onclick = () => {
      const x = snap(p, s), i = saved.findIndex((y) => same(x, y));
      i < 0 ? saved.unshift(x) : saved.splice(i, 1);
      const ok = changed();
      toast(i < 0 ? ok ? u.added : u.nosave : u.removed);
    };
    d.sync();
    d.append(a, c);
    return d;
  }
  function stage(p, s) {
    const box = el("div", "stage"), ja = el("p", "ja"), ro = el("p", "roma"), me = el("p", "meaning");
    mask(ja, ro, me);
    me.setAttribute("aria-live", "polite");
    const act = actions(p, s), groups = el("div", "groups");
    const draw = (i, typing) => {
      var _a;
      sentence(ja, p, s);
      roma(ro, p, s);
      me.textContent = meaning(p, s);
      act.sync();
      if (i != null && !typing) (_a = ja.querySelector(`[data-i="${i}"] .roll`)) == null ? void 0 : _a.classList.add("in");
      groups.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", s.sel[b.dataset.s] == b.dataset.n));
    };
    p.slots.forEach((opts, i) => {
      const g = el("div", "words");
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", UI[lang].changeable + " " + (p.slots.length > 1 ? i + 1 : ""));
      opts.forEach((o, n) => {
        const b = el("button");
        b.dataset.s = i;
        b.dataset.n = n;
        b.append(el("span", "l", p.count && i ? String(n + 1) : label(p, o)));
        const j = el("span", "j", JP.plain(o.ja));
        j.lang = "ja";
        b.append(j);
        b.onclick = () => {
          s.sel[i] = n;
          const inp = groups.querySelector("input");
          if (inp) inp.value = "";
          draw(i);
        };
        g.append(b);
      });
      groups.append(g);
      if (p.own && i === 0) {
        const l = el("label", "own"), inp = el("input");
        inp.maxLength = 30;
        inp.autocomplete = "off";
        inp.placeholder = T(p.own);
        inp.setAttribute("aria-label", UI[lang].type + ": " + T(p.own));
        inp.value = s.sel[0] === -1 ? s.own : "";
        inp.dataset.clarityMask = "true";
        l.append(el("span", null, UI[lang].type), inp);
        inp.oninput = () => {
          s.own = inp.value.replace(/[\[\]{}]/g, "").trim();
          s.sel[0] = s.own ? -1 : 0;
          draw(0, true);
        };
        groups.append(l);
      }
    });
    draw();
    box.append(ja, ro, me);
    if (p.tip) box.append(el("p", "tip", T(p.tip)));
    box.append(act, groups);
    return box;
  }
  function row(p) {
    const li = el("li", p.slots ? "pat" : "fix");
    if (!p.slots) {
      const s = st(p), ja2 = el("p", "ja"), ro = el("p", "roma");
      sentence(ja2, p, s);
      roma(ro, p, s);
      li.append(ja2, ro, el("p", "meaning", T(p.t)));
      if (p.tip) li.append(el("p", "tip", T(p.tip)));
      li.append(actions(p, s));
      return li;
    }
    const b = el("button", "fold"), ja = el("span", "ja");
    sentence(ja, p, st(p), true);
    b.setAttribute("aria-expanded", false);
    if (p.k) b.append(el("span", "k", T(p.k)));
    b.append(ja, el("span", "meaning", frame(p)));
    li.append(b);
    const set = (on) => {
      b.setAttribute("aria-expanded", on);
      const o = li.querySelector(".stage");
      if (o) o.remove();
      if (on) li.append(stage(p, st(p)));
      li.classList.toggle("open", on);
      st(p).open = on;
    };
    b.onclick = () => set(!st(p).open);
    if (st(p).open) set(true);
    return li;
  }
  let deck = null;
  function line(x) {
    const p = items[x.k], s = { sel: [...x.sel], own: x.own || "" }, ja = el("p", "ja"), ro = el("p", "roma"), me = el("p", "meaning", meaning(p, s));
    mask(ja, ro, me);
    sentence(ja, p, s);
    roma(ro, p, s);
    return { p, s, ja, ro, me };
  }
  const btn = (t, c, f) => {
    const b = el("button", c, t);
    b.onclick = f;
    return b;
  };
  function start() {
    const left = saved.filter((x) => !x.d), q = left.length ? left : [...saved];
    deck = { q, n: q.length, open: false };
    mine();
    scrollTo(0, 0);
    $("#mine button").focus();
  }
  function card(host, u) {
    if (!deck.q.length) {
      host.append(el("h1", null, u.done), el("div", "act"));
      host.lastChild.append(btn(u.back, "main", () => {
        deck = null;
        mine();
        scrollTo(0, 0);
      }), btn(u.redo, null, () => {
        deck = { q: [...saved], n: saved.length, open: false };
        mine();
      }));
      return;
    }
    const x = deck.q[0], c = line(x), box = el("div", "card"), next = (ok) => {
      x.d = ok ? 1 : 0;
      keep();
      deck.q.shift();
      if (!ok) deck.q.push(x);
      deck.open = false;
      mine();
      const f = $("#mine .card .meaning") || $("#mine h1");
      f.tabIndex = -1;
      f.focus();
    };
    box.append(el("p", "count", `${deck.n - deck.q.length + 1} / ${deck.n}`), c.me);
    if (deck.open) {
      const l = el("div", "act"), g = el("div", "act judge");
      l.append(btn(u.listen, null, () => speak(c.p, c.s)));
      g.append(btn(u.again, null, () => next(false)), btn(u.got, "main", () => next(true)));
      box.append(c.ja, c.ro, l, g);
    } else {
      const g = el("div", "act judge");
      g.append(btn(u.reveal, "main", () => {
        deck.open = true;
        mine();
        const j = $("#mine .card .ja");
        j.tabIndex = -1;
        j.focus();
      }));
      box.append(el("p", "tip", u.phint), g);
    }
    host.append(btn(u.back, "back", () => {
      deck = null;
      mine();
      scrollTo(0, 0);
    }), box);
  }
  function mine() {
    const h = $("#mine"), u = UI[lang];
    h.textContent = "";
    if (deck) {
      deck.q = deck.q.filter((x) => saved.includes(x));
      if (!saved.length) deck = null;
    }
    if (deck) {
      if (deck.q.length || deck.n) return card(h, u);
    }
    h.append(el("h1", null, u.mine));
    if (!saved.length) {
      h.append(el("p", "empty", u.empty));
      return;
    }
    const g = el("div", "go");
    g.append(btn(u.practice, "main", start), el("p", null, u.phint));
    h.append(g);
    const ul = el("ul");
    saved.forEach((x) => {
      const c = line(x), li = el("li", "fix"), a = el("div", "act");
      if (x.d) li.append(el("p", "known", u.known));
      a.append(btn(u.listen, null, () => speak(c.p, c.s)), btn(u.remove, "quiet", () => {
        const i = saved.indexOf(x);
        saved.splice(i, 1);
        changed();
        mine();
        const f = $("#mine li:nth-child(" + Math.min(i + 1, saved.length || 1) + ") button") || $("#tabAll");
        f.focus();
        toast(UI[lang].removed, () => {
          saved.splice(i, 0, x);
          changed();
          if (inMine()) {
            mine();
            const b = $("#mine li:nth-child(" + (i + 1) + ") button");
            if (b) b.focus();
          }
        });
      }));
      [...a.children].forEach((b) => b.setAttribute("aria-label", b.textContent + ": " + JP.plain(fullJa(c.p, { ...c.s, own: "" }))));
      li.append(c.ja, c.ro, c.me, a);
      ul.append(li);
    });
    h.append(ul);
  }
  const inMine = () => location.hash === "#my-list";
  let shown = null, keepY = 0;
  function tabs() {
    const u = UI[lang], a = $("#tabAll"), m = $("#tabMine");
    a.textContent = u.all;
    m.innerHTML = MARK;
    m.append(el("span", null, u.mine));
    if (saved.length) m.append(el("b", null, saved.length));
    a.setAttribute("aria-current", inMine() ? "false" : "page");
    m.setAttribute("aria-current", inMine() ? "page" : "false");
  }
  function view() {
    const m = inMine();
    if (m === shown) return;
    if (m && shown === false) keepY = scrollY;
    if (shown !== null) $("#toast").classList.remove("on");
    shown = m;
    $("#phrases").hidden = m;
    $("#mine").hidden = !m;
    if (m) {
      deck = null;
      mine();
    }
    tabs();
    scrollTo(0, m ? 0 : keepY);
    spy();
  }
  const secs = () => [...document.querySelectorAll("#list section")];
  const barH = () => $(".bar").offsetHeight;
  function spy() {
    let id = "";
    if (!inMine()) for (const s of secs()) {
      if (s.getBoundingClientRect().top <= barH() + 24) id = s.id;
      else break;
    }
    if ($("#topic").value !== id) $("#topic").value = id;
  }
  function goTopic(id) {
    if (inMine()) {
      history.pushState(null, "", location.pathname + location.search + "#all");
      view();
    }
    const s = id && document.getElementById(id);
    scrollTo(0, s ? Math.ceil(s.getBoundingClientRect().top + scrollY - barH()) : 0);
  }
  function topics() {
    const t = $("#topic"), v = t.value;
    t.textContent = "";
    t.setAttribute("aria-label", UI[lang].nav);
    const add = (id, n) => {
      const o = el("option", null, n);
      o.value = id;
      t.append(o);
    };
    add("", UI[lang].pick);
    PHRASES.forEach((s) => add("sec-" + s.id, T(s.t)));
    t.value = v;
  }
  function render() {
    const u = UI[lang];
    document.documentElement.lang = lang;
    document.title = u.title + " | Okaeri Trip";
    $("#h1").textContent = u.h1;
    $("#lead").textContent = u.lead;
    $("#lang").value = lang;
    const at = document.getElementById($("#topic").value), top = at && at.getBoundingClientRect().top;
    $("#demo").textContent = "";
    $("#demo").append(stage(items.where, demo));
    const list = $("#list");
    list.textContent = "";
    const sec = (id, t) => {
      const s = el("section");
      s.id = "sec-" + id;
      const ul = el("ul");
      s.append(el("h2", null, t), ul);
      list.append(s);
      return ul;
    };
    PHRASES.forEach((s) => {
      const ul = sec(s.id, T(s.t));
      s.items.forEach((p) => ul.append(row(p)));
    });
    topics();
    tabs();
    if (inMine()) mine();
    const f = $("#foot");
    f.textContent = "";
    f.append(el("p", null, u.foot));
    const a = el("a", null, u.tours);
    a.href = "https://okaeritrip.com/" + (["ko", "fr", "zh-Hant"].includes(lang) ? "?lang=" + lang : lang === "zh-Hans" ? "?lang=zh-Hant" : "");
    const g = el("a", null, u.ig);
    g.href = "https://www.instagram.com/okaeritrip/";
    f.append(a, g);
    if (at && !inMine()) scrollBy(0, document.getElementById(at.id).getBoundingClientRect().top - top);
  }
  const demo = { sel: [1], own: "" };
  for (const l in LANGS) {
    const o = el("option", null, LANGS[l]);
    o.value = l;
    o.lang = l;
    $("#lang").append(o);
  }
  $("#lang").onchange = (e) => {
    lang = e.target.value;
    try {
      localStorage.setItem("okaeri_phrases_lang", lang);
    } catch {
    }
    try {
      const q = new URL(location.href);
      q.searchParams.set("lang", lang);
      history.replaceState(null, "", q.href);
    } catch {
    }
    render();
  };
  $("#topic").onchange = (e) => goTopic(e.target.value);
  addEventListener("hashchange", view);
  addEventListener("popstate", view);
  $("#tabMine").onclick = () => {
    if (inMine() && deck) {
      deck = null;
      mine();
      scrollTo(0, 0);
    }
  };
  let tick = 0;
  addEventListener("scroll", () => {
    if (!tick) tick = requestAnimationFrame(() => {
      tick = 0;
      spy();
    });
  }, { passive: true });
  render();
  view();
  window.__test = { items, meaning, frame, label, fullJa, setLang: (l) => {
    lang = l;
  }, LANGS };
})();
