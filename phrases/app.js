(() => {
  const LANGS = { en: "English", "zh-Hant": "繁體中文", "zh-Hans": "简体中文", ko: "한국어", fr: "Français" };
  const UI = {
    en: { title: "Japanese phrases you can swap", h1: "Change one word and it’s your sentence.", lead: "The dark box is the part you can change. Tap a word below it.", listen: "Listen", show: "Show to someone", save: "Save", saved: "Saved", close: "Close", mine: "Saved phrases", type: "Or type your own", nosave: "Saved only until you close this page. Your browser blocks storage.", novoice: "Can’t play Japanese audio here. Try Safari or Chrome, or add a Japanese voice in your phone’s settings.", nav: "Topics", foot: "Made by Okaeri Trip. We run small guided tours in Tokyo.", tours: "See our tours", ig: "Instagram", changeable: "change this word" },
    "zh-Hant": { title: "換一個詞就能用的日文", h1: "換一個詞，就是你要說的話。", lead: "深色方塊是可以替換的部分。點下面的詞試試看。", listen: "播放", show: "給對方看", save: "收藏", saved: "已收藏", close: "關閉", mine: "我的收藏", type: "或自己輸入", nosave: "只會保留到關閉此頁為止，瀏覽器不允許儲存。", novoice: "這裡無法播放日文語音。請改用 Safari 或 Chrome，或在手機設定中加入日文語音。", nav: "主題", foot: "由 Okaeri Trip 製作。我們在東京提供小團導覽。", tours: "看看我們的行程", ig: "Instagram", changeable: "可替換" },
    "zh-Hans": { title: "换一个词就能用的日语", h1: "换一个词，就是你要说的话。", lead: "深色方块是可以替换的部分。点下面的词试试看。", listen: "播放", show: "给对方看", save: "收藏", saved: "已收藏", close: "关闭", mine: "我的收藏", type: "或自己输入", nosave: "只会保留到关闭此页为止，浏览器不允许存储。", novoice: "这里无法播放日语语音。请改用 Safari 或 Chrome，或在手机设置中添加日语语音。", nav: "主题", foot: "由 Okaeri Trip 制作。我们在东京提供小团导览。", tours: "看看我们的行程", ig: "Instagram", changeable: "可替换" },
    ko: { title: "단어만 바꿔 쓰는 일본어", h1: "단어 하나만 바꾸면 내 문장이 돼요.", lead: "진한 칸이 바꿀 수 있는 부분이에요. 아래 단어를 눌러 보세요.", listen: "듣기", show: "보여 주기", save: "저장", saved: "저장됨", close: "닫기", mine: "저장한 표현", type: "직접 입력하기", nosave: "브라우저가 저장을 막고 있어서 페이지를 닫으면 사라져요.", novoice: "여기서는 일본어 음성을 재생할 수 없어요. Safari나 Chrome에서 열거나, 휴대폰 설정에서 일본어 음성을 추가해 주세요.", nav: "주제", foot: "Okaeri Trip이 만들었어요. 도쿄에서 소규모 가이드 투어를 하고 있어요.", tours: "투어 보기", ig: "Instagram", changeable: "바꿀 수 있는 단어" },
    fr: { title: "Le japonais, un mot à la fois", h1: "Changez un mot, la phrase est à vous.", lead: "La case foncée est la partie à changer. Touchez un mot en dessous.", listen: "Écouter", show: "Montrer", save: "Garder", saved: "Gardé", close: "Fermer", mine: "Phrases gardées", type: "Ou écrivez le vôtre", nosave: "Gardé seulement jusqu’à la fermeture de la page : le navigateur bloque l’enregistrement.", novoice: "Impossible de lire le japonais ici. Essayez Safari ou Chrome, ou ajoutez une voix japonaise dans les réglages du téléphone.", nav: "Thèmes", foot: "Créé par Okaeri Trip. Nous proposons des visites guidées en petit groupe à Tokyo.", tours: "Voir nos visites", ig: "Instagram", changeable: "mot à changer" }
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
      return sel.some((n, i) => n === null || n === -1 && x.w[i] !== null) ? null : { k: x.k, sel, own };
    }).filter(Boolean);
  }
  const keep = () => store.set(KEY, saved.map((x) => ({ k: x.k, w: x.sel.map((n, i) => n === -1 ? null : JP.plain(items[x.k].slots[i][n].ja)), own: x.own })));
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
  function toast(t) {
    const e = $("#toast");
    e.textContent = t;
    e.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(() => e.classList.remove("on"), 5e3);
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
  let back = null;
  function openShow(from) {
    back = from;
    $("#show").hidden = false;
    document.body.classList.add("showing");
    $("#showX").focus();
  }
  function closeShow() {
    $("#show").hidden = true;
    document.body.classList.remove("showing");
    if (back) back.focus();
  }
  const same = (a, b) => a.k === b.k && JSON.stringify(a.sel) === JSON.stringify(b.sel) && (a.own || "") === (b.own || "");
  const snap = (p, s) => ({ k: p.key, sel: [...s.sel], own: s.sel.includes(-1) ? s.own : "" });
  function actions(p, s) {
    const u = UI[lang], d = el("div", "act"), a = el("button", "main", u.listen), b = el("button", null, u.show), c = el("button");
    a.onclick = () => speak(p, s);
    b.onclick = () => {
      sentence($("#showJa"), p, s);
      $("#showMean").textContent = meaning(p, s);
      $("#showX").textContent = u.close;
      openShow(b);
    };
    d.names = () => [a, b, c].forEach((x) => x.setAttribute("aria-label", x.textContent + ": " + JP.plain(fullJa(p, { ...s, own: "" }))));
    d.sync = () => {
      const on = saved.some((x) => same(x, snap(p, s)));
      c.textContent = on ? u.saved : u.save;
      c.setAttribute("aria-pressed", on);
      d.names();
    };
    c.onclick = () => {
      const x = snap(p, s), i = saved.findIndex((y) => same(x, y));
      i < 0 ? saved.unshift(x) : saved.splice(i, 1);
      const inMine = !!d.closest("#sec-mine");
      if (!keep() && i < 0) toast(UI[lang].nosave);
      document.querySelectorAll(".act").forEach((e) => e.sync());
      mine();
      nav();
      if (inMine) {
        const f = $("#sec-mine button") || $("#nav a");
        f.focus();
      }
    };
    d.sync();
    d.append(a, b, c);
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
  function mine() {
    const h = $("#sec-mine");
    h.hidden = !saved.length;
    const ul = h.querySelector("ul");
    ul.textContent = "";
    saved.forEach((x) => {
      const p = items[x.k], s = { sel: x.sel ? [...x.sel] : [], own: x.own || "" }, li = el("li", "fix"), ja = el("p", "ja"), ro = el("p", "roma");
      const me = el("p", "meaning", meaning(p, s));
      mask(ja, ro, me);
      sentence(ja, p, s);
      roma(ro, p, s);
      li.append(ja, ro, me, actions(p, s));
      ul.append(li);
    });
  }
  function nav() {
    const n = $("#nav");
    n.setAttribute("aria-label", UI[lang].nav);
    n.textContent = "";
    [...saved.length ? [{ id: "mine", n: UI[lang].mine }] : [], ...PHRASES.map((s) => ({ id: s.id, n: T(s.t) }))].forEach((s) => {
      const a = el("a", null, s.n);
      a.href = "#sec-" + s.id;
      n.append(a);
    });
  }
  function render() {
    const u = UI[lang];
    document.documentElement.lang = lang;
    document.title = u.title + " | Okaeri Trip";
    $("#h1").textContent = u.h1;
    $("#lead").textContent = u.lead;
    document.querySelectorAll("#langs button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === lang));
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
    sec("mine", u.mine);
    PHRASES.forEach((s) => {
      const ul = sec(s.id, T(s.t));
      s.items.forEach((p) => ul.append(row(p)));
    });
    mine();
    nav();
    const f = $("#foot");
    f.textContent = "";
    f.append(el("p", null, u.foot));
    const a = el("a", null, u.tours);
    a.href = "https://okaeritrip.com/" + (["ko", "fr", "zh-Hant"].includes(lang) ? "?lang=" + lang : lang === "zh-Hans" ? "?lang=zh-Hant" : "");
    const g = el("a", null, u.ig);
    g.href = "https://www.instagram.com/okaeritrip/";
    f.append(a, g);
  }
  const demo = { sel: [1], own: "" };
  for (const l in LANGS) {
    const b = el("button", null, LANGS[l]);
    b.dataset.l = l;
    b.lang = l;
    b.onclick = () => {
      lang = l;
      try {
        localStorage.setItem("okaeri_phrases_lang", l);
      } catch {
      }
      try {
        const q = new URL(location.href);
        q.searchParams.set("lang", l);
        history.replaceState(null, "", q.href);
      } catch {
      }
      render();
    };
    $("#langs").append(b);
  }
  $("#showX").onclick = closeShow;
  document.addEventListener("keydown", (e) => {
    if ($("#show").hidden) return;
    if (e.key === "Escape") closeShow();
    if (e.key === "Tab") {
      e.preventDefault();
      $("#showX").focus();
    }
  });
  render();
  window.__test = { items, meaning, frame, label, fullJa, setLang: (l) => {
    lang = l;
  }, LANGS };
})();
