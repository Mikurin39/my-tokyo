/**
 * Okaeri Trip — booking backend (Google Apps Script)
 *
 * 何をするか:
 *  - GET  ?action=availability&from=YYYY-MM-DD&to=YYYY-MM-DD
 *      → Googleカレンダーの予定を見て、埋まっている日時を返す（サイトのカレンダーがグレーアウトされる）
 *  - POST {key, date, time, name, email, guests, phone, notes, lang, ageOk}   … 値段の決まったツアーの予約
 *      → Stripe の鍵があるとき: カレンダーに「支払い待ち」の仮予定を入れて枠を押さえ、
 *        Stripe の支払いページ（Checkout）を作って URL を返す。支払いが終わったら確定メール。
 *      → Stripe の鍵がないとき: 今までどおり、予定を作って確認メールを送る（支払いはあとでリンクを送る）
 *  - GET  ?action=confirm&session_id=cs_…  … 支払い後に戻ってきたページから呼ぶ。支払い済みなら予約を確定
 *  - GET  ?action=release&booking=<id>     … 支払いをやめて戻ってきたとき。仮予定を消して枠をあける
 *  - POST {type:"request", …}               … カスタム・撮影の相談（支払いはあとでリンクを送る）
 *
 * Stripe の秘密の鍵は、このファイルに書かない。
 * 「プロジェクトの設定」→「スクリプト プロパティ」に STRIPE_SECRET_KEY として入れる（SETUP.md）。
 * 支払いを終えたのにページを閉じた人の分は、sweepHolds() が10分ごとに確定させる（installTrigger() を1回実行）。
 *
 * デプロイ方法は SETUP.md を参照。
 */

const CALENDAR = CalendarApp.getDefaultCalendar();      // 予約を入れるカレンダー
const TZ = "Asia/Tokyo";
const SITE_URL = "https://okaeritrip.com";
const HOLD_MINUTES = 30;        // 支払い画面の有効時間。そのあいだ枠を押さえる（Stripe の最短が30分）
const MAX_ADVANCE_DAYS = 90;    // サイトの js/config.js と同じ
const CUTOFF_HOURS = 3;         // ツアー開始の何時間前まで予約できるか
const HOLD_TAG = "⏳ Waiting for payment";

/* 値段・開始時刻はサイトの js/tours.js と同じにする（変えたら両方直して、Apps Script を新バージョンで公開し直す）。
   お客さんの画面から来た金額は使わず、必ずここで計算する。 */
const TOURS = {
  izakaya:   { name: "Shinjuku Night Izakaya & Golden Gai Crawl", price: 15000, small: { 1: 22000 }, max: 12, hours: 3, slots: ["18:00"], minAge: 20,
               meeting: "Omoide Yokocho, near Shinjuku Station West Exit. We'll send the exact spot with a photo by email before the tour." },
  shibuya:   { name: "Shibuya Crossing & Yokocho Bar Hop", price: 12800, small: { 1: 30000, 2: 17500, 3: 13500 }, max: 10, hours: 3.2, slots: ["17:30"], minAge: 20,
               meeting: "In front of the \"Myth of Tomorrow\" mural, in the indoor passage between JR Shibuya Station and Shibuya Mark City." },
  shimokita: { name: "Shimokitazawa Vintage, Curry & Cream Puff Tour", price: 6800, small: { 1: 9800 }, max: 8, hours: 2.67, slots: ["11:00"], minAge: 0,
               closed: {"from": "2027-01-08", "dow": [2], "open": ["2027-02-23", "2027-11-23"], "dates": ["2027-02-24", "2027-11-24"]},
               meeting: "Shimokitazawa Station, outside the Odakyu Line East Gate (sign: \"Odakyu Line ONLY\"), next to the area map board. Your guide will hold an \"Okaeri Trip\" sign." },
  shrine:    { name: "Meiji Jingu Shrine & Senso-ji Temple Morning Tour", price: 9800, max: 10, hours: 4.2, slots: ["09:00"], minAge: 0,
               meeting: "JR Harajuku Station, West Exit." }
};
/* サイトの js/tour.js の closedDay と同じ決まり */
function closedDay_(t, v) { const c = t.closed; if (!c) return false; if ((c.dates || []).indexOf(v) >= 0 || (c.from && v < c.from)) return true; if ((c.open || []).indexOf(v) >= 0) return false; return (c.dow || []).indexOf(new Date(Date.parse(v + "T12:00:00+09:00")).getUTCDay()) >= 0; }
const EMAIL_RE = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;   // 宛先は1つだけ
const unitPrice = function (t, n) { return (t.small && t.small[n]) || t.price; };
const yen = function (n) { return "¥" + Number(n).toLocaleString("en-US"); };
const props = function () { return PropertiesService.getScriptProperties(); };
const stripeKey = function () { return props().getProperty("STRIPE_SECRET_KEY") || ""; };
const stripeEnv = function () { return /_live_/.test(stripeKey()) ? "live" : "test"; };
// 通知先。匿名のお客さんから呼ばれると getActiveUser は空になるので、デプロイした本人（getEffectiveUser）を使う
const ownerEmail = function () { return props().getProperty("OWNER_EMAIL") || Session.getEffectiveUser().getEmail(); };
const getHold = function (id) { const v = props().getProperty("hold_" + id); return v ? JSON.parse(v) : null; };
/* 1日あたりの回数を数える。上限をこえたら false */
function countToday(name, limit) {
  const k = "count_" + name + "_" + Utilities.formatDate(new Date(), TZ, "yyyyMMdd");
  const n = Number(props().getProperty(k) || 0);
  if (n >= limit) return false;
  props().setProperty(k, String(n + 1));
  return true;
}
const putHold = function (id, bk) { props().setProperty("hold_" + id, JSON.stringify(bk)); };

function doGet(e) {
  const p = (e && e.parameter) || {};
  try {
    if (p.action === "availability") {
      // ツアーの開始時刻ごとに「うまっているか」だけを返す（予定の中身や時刻はお客さんに見せない）
      const today = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
      const fromD = /^\d{4}-\d{2}-\d{2}$/.test(p.from || "") && p.from > today ? p.from : today;
      const from = new Date(fromD + "T00:00:00+09:00");
      let to = /^\d{4}-\d{2}-\d{2}$/.test(p.to || "") ? new Date(p.to + "T23:59:59+09:00") : from;
      const cap = new Date(Date.now() + (MAX_ADVANCE_DAYS + 2) * 86400000);
      if (to > cap) to = cap;
      const events = CALENDAR.getEvents(from, to), busy = [];
      for (let d = new Date(from.getTime()); d <= to; d = new Date(d.getTime() + 86400000)) {
        const date = Utilities.formatDate(d, TZ, "yyyy-MM-dd"), seen = {};
        Object.keys(TOURS).forEach(function (k) {
          const t = TOURS[k];
          t.slots.forEach(function (tm) {
            if (seen[tm]) return;
            const s = new Date(date + "T" + tm + ":00+09:00"), e = new Date(s.getTime() + t.hours * 3600000);
            if (events.some(function (ev) { return ev.getStartTime() < e && ev.getEndTime() > s; })) { seen[tm] = 1; busy.push({ date: date, time: tm }); }
          });
        });
      }
      return json({ busy: busy, pay: !!stripeKey() });
    }
    if (p.action === "confirm") return json(confirmSession(p.session_id));
    if (p.action === "release") return json(releaseBooking(p.booking));
  } catch (err) {
    return json({ ok: false, error: String(err.message || err) });
  }
  return json({ ok: true, service: "Okaeri Trip booking", pay: !!stripeKey() });
}

function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents);
    // Custom / photo tour requests: no calendar event, just pass the request on and confirm to the guest.
    if (b.type === "request") {
      ["tour", "name", "email", "text"].forEach(function (k) { if (!b[k]) throw new Error("missing field: " + k); });
      if (!EMAIL_RE.test(b.email)) throw new Error("bad email");
      if (!countToday("req", 20)) throw new Error("too many requests today. Please email us.");   // 自動返信を悪用されないように1日20件まで
      MailApp.sendEmail({ to: ownerEmail(), replyTo: b.email, subject: "[Okaeri Trip] " + b.tour + " request from " + b.name, body: b.text });
      MailApp.sendEmail({ to: b.email, subject: "Okaeri Trip: we received your " + b.tour + " request",
        body: "Hi " + b.name + ",\n\nThank you for your request. We'll reply within 2 days with a plan and a price.\n" +
              "If you have reference images, just reply to this email and attach them.\n\nHere is what you sent:\n\n" + b.text + "\n\nOkaeri Trip" });
      return json({ ok: true });
    }

    ["key", "date", "time", "name", "email", "guests"].forEach(function (k) {
      if (!b[k]) throw new Error("missing field: " + k);
    });
    const t = TOURS[b.key];
    if (!t) throw new Error("unknown tour");
    if (!EMAIL_RE.test(b.email)) throw new Error("bad email");
    const guests = parseInt(b.guests, 10);
    if (!(guests >= 1 && guests <= t.max)) throw new Error("number of guests must be 1 to " + t.max);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date) || t.slots.indexOf(b.time) < 0) throw new Error("bad date or time");
    if (t.minAge && b.ageOk !== true) throw new Error("age not confirmed");
    if (closedDay_(t, b.date)) throw new Error("no tour on this date");
    const start = new Date(b.date + "T" + b.time + ":00+09:00");
    const end = new Date(start.getTime() + t.hours * 3600 * 1000);
    const now = Date.now();
    if (start.getTime() < now + CUTOFF_HOURS * 3600 * 1000) throw new Error("too late to book this date online. Please email us.");
    if (start.getTime() > now + (MAX_ADVANCE_DAYS + 1) * 86400 * 1000) throw new Error("date is too far ahead");

    const bk = {
      key: b.key, tour: t.name, date: b.date, time: b.time, hours: t.hours, guests: guests,
      unit: unitPrice(t, guests), name: String(b.name).slice(0, 100), email: String(b.email).slice(0, 200),
      phone: String(b.phone || "").slice(0, 50), notes: String(b.notes || "").slice(0, 1000), lang: String(b.lang || "en").slice(0, 10)
    };
    bk.total = bk.unit * guests;

    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      // ダブルブッキングチェック（支払い待ちの仮予定も「埋まっている」に数える）
      if (CALENDAR.getEvents(start, end).length > 0) {
        return json({ ok: false, error: "This slot was just taken. Please pick another time." });
      }
      if (!stripeKey()) {   // Stripe をまだつないでいないとき: 今までどおり
        CALENDAR.createEvent(title(bk, "📝 Pay later"), start, end, { description: details(bk) });
        sendGuest(bk, false); sendOwner(bk, false);
        return json({ ok: true });
      }
      // 同じメールアドレスの支払い待ちは2件まで（いたずらで枠を埋められないように）
      const all = props().getProperties();
      const open = Object.keys(all).filter(function (k) { return k.indexOf("hold_") === 0 && JSON.parse(all[k]).email.toLowerCase() === bk.email.toLowerCase(); });
      if (open.length >= 2) return json({ ok: false, error: "You already have a booking waiting for payment. Please finish it or try again in 30 minutes." });
      if (Object.keys(all).filter(function (k) { return k.indexOf("hold_") === 0; }).length >= 10) throw new Error("too many bookings waiting for payment. Please try again later.");

      // 先に予約番号を決めて保存してから、Stripe を呼ぶ（途中で止まっても sweepHolds が片づけられるように）
      const id = Utilities.getUuid().replace(/-/g, "");
      const hold = CALENDAR.createEvent(title(bk, HOLD_TAG), start, end, { description: details(bk) + "\nBooking id: " + id });
      bk.eventId = hold.getId();
      bk.created = now;
      bk.env = stripeEnv();
      bk.exp = Math.floor(now / 1000) + HOLD_MINUTES * 60 + 60;   // 先に決めておく（同じ内容で呼び直せば Stripe は同じ支払いページを返す）
      putHold(id, bk);
      let session;
      try {
        session = createCheckout(bk, id);
      } catch (err) {
        hold.deleteEvent();
        props().deleteProperty("hold_" + id);
        throw err;
      }
      bk.sid = session.id;
      putHold(id, bk);
      return json({ ok: true, url: session.url });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return json({ ok: false, error: String(err.message || err) });
  }
}

/* ---------- Stripe ---------- */

function stripe(method, path, payload, idem) {
  const headers = { Authorization: "Bearer " + stripeKey() };
  if (idem) headers["Idempotency-Key"] = idem;
  const res = UrlFetchApp.fetch("https://api.stripe.com/v1/" + path, {
    method: method, payload: payload, muteHttpExceptions: true, headers: headers
  });
  const body = JSON.parse(res.getContentText());
  if (res.getResponseCode() >= 300) throw new Error("Stripe: " + ((body.error && body.error.message) || res.getResponseCode()));
  return body;
}

function createCheckout(bk, id) {
  const back = SITE_URL + "/tour.html?t=" + bk.key + (bk.lang !== "en" ? "&lang=" + encodeURIComponent(bk.lang) : "");
  const locales = { ja: "ja", ko: "ko", fr: "fr", "zh-Hant": "zh-TW", en: "en" };
  return stripe("post", "checkout/sessions", {
    "mode": "payment",
    "payment_method_types[0]": "card",   // カードだけ（あとから入金される払い方は使わない）
    "line_items[0][price_data][currency]": "jpy",
    "line_items[0][price_data][unit_amount]": String(bk.unit),   // 円は小数がないので、そのままの金額
    "line_items[0][price_data][product_data][name]": bk.tour,
    "line_items[0][price_data][product_data][description]": bk.date + " " + bk.time + " (Japan time), " + bk.guests + (bk.guests === 1 ? " guest" : " guests"),
    "line_items[0][quantity]": String(bk.guests),
    "customer_email": bk.email,
    "client_reference_id": id,
    "locale": locales[bk.lang] || "auto",
    "expires_at": String(bk.exp),
    "success_url": back + "&paid={CHECKOUT_SESSION_ID}",
    "cancel_url": back + "&canceled=" + id,
    "payment_intent_data[description]": bk.tour + " " + bk.date + " " + bk.time + " x" + bk.guests,
    "metadata[booking]": id, "metadata[tour]": bk.key, "metadata[date]": bk.date, "metadata[time]": bk.time, "metadata[guests]": String(bk.guests)
  }, "checkout-" + id);
}

/* 支払い済みなら予約を確定（何度呼ばれても、メールは1回だけ） */
function confirmSession(sid) {
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(String(sid || ""))) throw new Error("bad session id");
  const s = stripe("get", "checkout/sessions/" + sid);   // Stripe に本当にある支払いだけを扱う
  const id = s.client_reference_id;
  if (!id) return { ok: false, error: "booking not found" };
  return finalize(id, s);
}

function finalize(id, s) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const done = props().getProperty("done_" + id);
    if (done) { const d0 = JSON.parse(done); return d0.amountOk === false ? { ok: true, paid: false } : { ok: true, paid: true, booking: publicInfo(d0) }; }
    const bk = getHold(id);
    if (!bk || bk.sid !== s.id) {
      if (s.payment_status === "paid" && !props().getProperty("lost_" + s.id)) {   // 払われたのに予約の記録がない: 自分に知らせる（1回だけ）
        props().setProperty("lost_" + s.id, "1");
        MailApp.sendEmail({ to: ownerEmail(), subject: "⚠️ CHECK Okaeri Trip: payment without a booking",
          body: "Stripe checkout " + s.id + " was paid (" + yen(s.amount_total) + ", " + (s.customer_email || "-") + ") but the booking record was not found. Please check Stripe and contact the guest." });
      }
      return { ok: false, error: "booking not found" };
    }
    if (s.payment_status !== "paid") return { ok: true, paid: false };
    bk.paid = s.amount_total;
    bk.amountOk = s.currency === "jpy" && s.amount_total === bk.total;
    bk.warn = bk.amountOk ? "" : "⚠️ Paid amount differs from the booking price. The guest was NOT sent a confirmation. Please check in Stripe.";
    // 1) カレンダーを先に「支払い済み」にする（ここで失敗したら、次の確認でやり直せる）
    const start = new Date(bk.date + "T" + bk.time + ":00+09:00"), end = new Date(start.getTime() + bk.hours * 3600 * 1000);
    let ev = CALENDAR.getEventById(bk.eventId);
    if (!ev) {   // 仮予定が手で消されていたら作り直す。その間に別の予定が入っていたら知らせる
      if (CALENDAR.getEvents(start, end).length > 0) bk.warn = (bk.warn ? bk.warn + "\n" : "") + "⚠️ The slot was taken while this guest was paying. Please contact the guest (refund or another date).";
      ev = CALENDAR.createEvent(title(bk, "🏮 PAID"), start, end, { description: details(bk) });
      bk.eventId = ev.getId();
    }
    ev.setTitle(title(bk, bk.warn ? "⚠️ PAID — CHECK" : "🏮 PAID"));
    ev.setDescription(details(bk));
    // 2) 「確定済み」を記録してから、メールを送る（メールが失敗しても二重には送らない）
    props().setProperty("done_" + id, JSON.stringify(bk));
    props().deleteProperty("hold_" + id);
    if (bk.amountOk) { try { sendGuest(bk, true); } catch (err) { console.error("guest mail: " + err); } }
    try { sendOwner(bk, true); } catch (err) { console.error("owner mail: " + err); }
    if (!bk.amountOk) return { ok: true, paid: false };
    return { ok: true, paid: true, booking: publicInfo(bk) };
  } finally {
    lock.releaseLock();
  }
}

/* 支払いをやめたとき: Stripe のページを閉じて、仮予定を消す */
function releaseBooking(id) {
  if (!/^[a-f0-9]{32}$/.test(String(id || ""))) throw new Error("bad booking id");
  const bk = getHold(id);
  if (!bk) return { ok: true, released: !props().getProperty("done_" + id), paid: !!props().getProperty("done_" + id) };
  const r = settle(id, bk, true);
  return { ok: true, released: r === "dropped", paid: r === "paid" };
}

/* 1件の支払い待ちを片づける。force=true は「すぐやめる」。戻り値: "paid" / "dropped" / "waiting" */
function settle(id, bk, force) {
  if (!bk.sid) {   // 支払いページの番号を保存する前に止まったもの: 同じ内容で呼び直して、作られていたか確かめる
    if (!force && Date.now() - bk.created < 5 * 60000) return "waiting";
    let s0 = null;
    if (bk.env === stripeEnv()) { try { s0 = createCheckout(bk, id); } catch (err) {} }
    if (!s0) { if (Date.now() - bk.created > (HOLD_MINUTES + 15) * 60000 || force) { dropHold(id, bk); return "dropped"; } return "waiting"; }
    bk.sid = s0.id; putHold(id, bk);
  }
  if (bk.env !== stripeEnv()) {   // テスト用と本番の鍵を入れ替えたあとに残っていたもの
    if (Date.now() - bk.created > (HOLD_MINUTES + 15) * 60000) { dropHold(id, bk); return "dropped"; }
    return "waiting";
  }
  let s = stripe("get", "checkout/sessions/" + bk.sid);
  if (s.payment_status === "paid") { finalize(id, s); return "paid"; }
  if (s.status === "open" && (force || Date.now() - bk.created > (HOLD_MINUTES + 15) * 60000)) {
    try { stripe("post", "checkout/sessions/" + bk.sid + "/expire", {}); } catch (err) {}
    s = stripe("get", "checkout/sessions/" + bk.sid);   // 閉じる直前に払われていないか確かめ直す
    if (s.payment_status === "paid") { finalize(id, s); return "paid"; }
  }
  if (s.status === "expired") { dropHold(id, bk); return "dropped"; }
  return "waiting";
}

function dropHold(id, bk) {
  const ev = bk.eventId && CALENDAR.getEventById(bk.eventId);
  if (ev) ev.deleteEvent();
  props().deleteProperty("hold_" + id);
}

/* 10分ごと: 支払ったのに戻ってこなかった人を確定、期限切れの仮予定を消す */
function sweepHolds() {
  const all = props().getProperties();
  Object.keys(all).forEach(function (k) {
    if (k.indexOf("hold_") !== 0) return;
    try { settle(k.slice(5), JSON.parse(all[k]), false); } catch (err) { console.error("sweep " + k + ": " + err); }
  });
  // 記録が残っていない仮予定（保存の途中で止まったもの）を消す
  const now = props().getProperties(), known = {};
  Object.keys(now).forEach(function (k) { if (k.indexOf("hold_") === 0 || k.indexOf("done_") === 0) known[JSON.parse(now[k]).eventId] = 1; });
  CALENDAR.getEvents(new Date(), new Date(Date.now() + (MAX_ADVANCE_DAYS + 2) * 86400000)).forEach(function (ev) {
    if (ev.getTitle().indexOf(HOLD_TAG) === 0 && !known[ev.getId()] && Date.now() - ev.getDateCreated().getTime() > (HOLD_MINUTES + 15) * 60000) ev.deleteEvent();
  });
  Object.keys(all).forEach(function (k) {   // 前の日の回数は消す
    if (k.indexOf("count_") === 0 && k.slice(-8) !== Utilities.formatDate(new Date(), TZ, "yyyyMMdd")) props().deleteProperty(k);
  });
  // 確定済みの記録は90日で消す
  Object.keys(all).forEach(function (k) {
    if (k.indexOf("done_") !== 0) return;
    if (Date.now() - (JSON.parse(all[k]).created || 0) > 90 * 86400000) props().deleteProperty(k);
  });
}

/* 最初に1回だけ、エディタで実行する（sweepHolds を10分ごとに動かす） */
function installTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (tr) {
    if (tr.getHandlerFunction() === "sweepHolds") ScriptApp.deleteTrigger(tr);
  });
  ScriptApp.newTrigger("sweepHolds").timeBased().everyMinutes(10).create();
}

/* ---------- 予定とメール ---------- */

function title(bk, tag) {
  return tag + " [Okaeri Trip] " + bk.tour + " — " + bk.name + " (" + bk.guests + (bk.guests === 1 ? " guest)" : " guests)");
}

function details(bk) {
  return (bk.warn ? bk.warn + "\n\n" : "") +
    "Tour: " + bk.tour + "\n" +
    "Guests: " + bk.guests + "\n" +
    "Price: " + yen(bk.unit) + " × " + bk.guests + " = " + yen(bk.total) + (bk.paid ? " (paid " + yen(bk.paid) + " by card)" : "") + "\n" +
    "Name: " + bk.name + "\n" +
    "Email: " + bk.email + "\n" +
    "WhatsApp: " + (bk.phone || "-") + "\n" +
    "Notes: " + (bk.notes || "-") + "\n" +
    "Site language: " + bk.lang + "\n\n" +
    "Booked via okaeritrip.com";
}

/* 戻りページに返す内容。メールアドレスは一部だけ見せる */
function publicInfo(bk) {
  const m = bk.email.split("@");
  return { date: bk.date, time: bk.time, guests: bk.guests, total: bk.paid || bk.total, email: m[0].slice(0, 2) + "***@" + m[1] };
}

function sendGuest(bk, paid) {
  MailApp.sendEmail({
    to: bk.email,
    replyTo: ownerEmail(),
    subject: "🏮 Okaeri Trip — " + (paid ? "Booking confirmed: " : "Booking received: ") + bk.tour + " (" + bk.date + ")",
    body:
      "Hi " + bk.name + ",\n\n" +
      (paid ? "Thank you! Your payment went through and your booking is confirmed.\n\n" : "Thank you for booking with Okaeri Trip!\n\n") +
      "Tour:   " + bk.tour + "\n" +
      "Date:   " + bk.date + "\n" +
      "Start:  " + bk.time + " (Japan time), about " + bk.hours + " hours\n" +
      "Guests: " + bk.guests + "\n" +
      (paid ? "Paid:   " + yen(bk.paid) + " by card\n\n" : "Price:  " + yen(bk.unit) + " × " + bk.guests + " = " + yen(bk.total) + "\n\n") +
      "Meeting point: " + TOURS[bk.key].meeting + "\n\n" +
      (paid ? "" : "Payment: we'll send you a secure credit-card payment link shortly — your reservation is confirmed once payment is completed.\n") +
      "Cancellation: free until 24 hours before the tour starts, 100% within 24 hours of the start or if you don't come.\n" +
      "To cancel or change, just reply to this email.\n\n" +
      "See you in Tokyo!\nMikuri — Okaeri Trip\n" +
      ownerEmail(),
  });
}

function sendOwner(bk, paid) {
  MailApp.sendEmail({
    to: ownerEmail(),
    replyTo: bk.email,
    subject: (bk.warn ? "⚠️ CHECK " : "") + (paid ? "💳 Paid booking: " : "🔔 New booking (not paid yet): ") + bk.tour + " " + bk.date + " " + bk.time + " — " + bk.name,
    body: details(bk) + (paid ? "" : "\n\nSend a payment link from Stripe."),
  });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
