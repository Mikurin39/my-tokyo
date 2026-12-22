/* Visitor stats: Google Analytics 4 (numbers, pages, events) + Microsoft Clarity (heatmaps, scroll maps).
   Both stay off until an ID is filled in below. The IDs are public, not secrets.
   - GA_ID:      "G-XXXXXXXXXX"  (GA4 > Admin > Data streams > Web)
   - CLARITY_ID: "abcd123xyz"    (clarity.microsoft.com > Settings > Setup)
   Load this file plainly (not async) in <head>, so window.okTrack exists before the page scripts run.
   Privacy: no names, emails or form values are sent; URLs keep only a known-looking ?t= and ?lang=;
   nothing loads on the page that comes back from Stripe until its address has been cleaned;
   visitors whose clock is set to a European time zone are not tracked at all (we show no cookie banner). */
(function(){
  var GA_ID = "G-TGR3J1XLJM", CLARITY_ID = "zktnpmzkue";
  var local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]stats=1/.test(location.search);  // don't count our own previews
  var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch(e){}
  var europe = /^Europe\/|^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$|^Arctic\//.test(tz);
  var on = !!(GA_ID || CLARITY_ID) && !local && !europe;

  var queue = [], started = false;
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.okTrack = function(name, params){ if(!on || !GA_ID) return; if(started) gtag("event", name, params || {}); else queue.push([name, params || {}]); };

  function safeQuery(){
    var q = new URLSearchParams(location.search), keep = new URLSearchParams();
    if(/^[a-z][a-z-]{1,24}$/.test(q.get("t") || "")) keep.set("t", q.get("t"));
    if(/^(en|ja|ko|fr|zh-Hant)$/.test(q.get("lang") || "")) keep.set("lang", q.get("lang"));
    return String(keep) ? "?" + keep : "";
  }
  function stripeReturn(){ var q = new URLSearchParams(location.search); return q.has("paid") || q.has("canceled"); }

  // call again after the Stripe return page has cleaned its address (tour.js does this)
  window.okStart = function(){
    if(!on || started || stripeReturn()) return;
    started = true;
    if(GA_ID){
      gtag("consent", "default", {analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"});
      gtag("js", new Date());
      gtag("config", GA_ID, {page_location: location.origin + location.pathname + safeQuery(), page_referrer: document.referrer.split(/[?#]/)[0]});
      var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
      document.head.appendChild(s);
      queue.forEach(function(e){ gtag("event", e[0], e[1]); }); queue = [];
    }
    if(CLARITY_ID){
      (function(c,l,a,r,i,t,y){ c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", CLARITY_ID);
    }
  };
  if(!on) return;
  okStart();
  if(!GA_ID) return;

  var page = location.pathname.indexOf("/blog/") >= 0 ? "blog" : /tour\.html$/.test(location.pathname) ? "tour" : location.pathname.indexOf("/phrases/") >= 0 ? "phrases" : "home";
  var tq = new URLSearchParams(safeQuery()).get("t") || "";

  // how far down people read: 25 / 50 / 75 / 100 % (only after the visitor really scrolls)
  var marks = [25, 50, 75, 100], sent = {}, moved = false;
  function onScroll(){
    var h = document.documentElement, max = h.scrollHeight - innerHeight;
    if(max < 200) return;   // page too short to measure
    var pct = scrollY >= max - 4 ? 100 : scrollY / max * 100;
    marks.forEach(function(m){ if(pct >= m && !sent[m]){ sent[m] = 1; okTrack("scroll_depth", {percent: m, page_type: page, tour: tq}); } });
  }
  ["wheel", "touchmove", "keydown"].forEach(function(ev){ addEventListener(ev, function(){ moved = true; }, {passive: true, once: true}); });
  addEventListener("scroll", function(){ if(moved) onScroll(); }, {passive: true});

  // which parts of the page people reach (reach rate per section shows where people stop)
  function watchSections(){
    if(!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting && e.intersectionRatio >= 0.3){ okTrack("section_view", {section: e.target.id, page_type: page, tour: tq}); io.unobserve(e.target); }
      });
    }, {threshold: [0.3]});
    document.querySelectorAll("section[id]").forEach(function(el){ io.observe(el); });
  }

  // what gets clicked: links and buttons (their own label, never what was typed)
  document.addEventListener("click", function(e){
    var el = e.target.closest && e.target.closest("a, button, summary");
    if(!el || el.closest("form")) return;
    if(el.closest('[data-no-track], dialog[data-view="wizard"]')){ okTrack("ui_click", {label: "(quiz)", link: "", area: "quiz", page_type: page, tour: tq}); return; }   // quiz answers are personal: count the click only
    var label = (el.getAttribute("data-track") || el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 50);
    if(/@/.test(label)) label = "(email)";
    var href = el.getAttribute("href") || "", link = "";
    if(/^mailto:/i.test(href)) link = "mailto";
    else if(/^tel:/i.test(href)) link = "tel";
    else if(href){
      try {
        var u = new URL(href, location.href), t = u.searchParams.get("t");
        link = u.host !== location.host ? u.host : u.pathname + (/^[a-z][a-z-]{1,24}$/.test(t || "") ? "?t=" + t : "") + (/^#[\w-]{1,30}$/.test(u.hash) ? u.hash : "");
      } catch(err){}
    }
    var sec = el.closest("section[id], header, footer, nav, aside[id]");
    okTrack("ui_click", {label: label, link: link.slice(0, 100), area: sec ? (sec.id || sec.tagName.toLowerCase()) : "", page_type: page, tour: tq});
  }, true);

  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", watchSections); else watchSections();
})();
