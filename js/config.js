/* Shared settings for the home page and tour pages.
   GAS_URL: Google Apps Script Web App URL (see gas/SETUP.md). Until it's set, requests open a pre-filled email. */
window.CONFIG = {
  SITE_URL: "https://okaeritrip.com",   // tools/set_domain.py changes this when the site moves to its own domain
  GAS_URL: "",
  STAFF_GAS_URL: "https://script.google.com/macros/s/AKfycbxz2BgscOTSvHi-S0lr4Nw-kcC0O0kyIoJcwhPzLmNcH1hzUPj4FV0VolHC91Q9OKHYRg/exec",   // スタッフ用ページ（シフト・担当）だけが使う
  CONTACT_EMAIL: "japan@okaeritrip.com",
  INSTAGRAM_URL: "https://www.instagram.com/okaeritrip/",
  MAX_ADVANCE_DAYS: 90
};
