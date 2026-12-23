/* Google Analytics 4 — optional analytics, no advertising. */
(function () {
  "use strict";
  const ID = "G-WQ5RT0GT5M";
  const ENABLED = true;
  const allowedHosts = ["axelcruzm.com", "www.axelcruzm.com"];
  if (window.self !== window.top || !allowedHosts.includes(location.hostname) || !ENABLED) return;
  const storageKey = "ac-analytics-consent-v1";
  const disableKey = "ga-disable-" + ID;
  const lang = document.documentElement.lang.toLowerCase().startsWith("es");
  const T = lang ? {
    title: "Estadísticas opcionales", message: "Con tu permiso usamos cookies de Google Analytics para medir visitas, descargas y clics de contacto. Puedes rechazarlo y seguir navegando.",
    accept: "Aceptar estadísticas", decline: "Rechazar", settings: "Preferencias de estadísticas"
  } : {
    title: "Optional analytics", message: "With your permission, we use Google Analytics cookies to measure visits, downloads and contact clicks. You can decline and continue browsing.",
    accept: "Accept analytics", decline: "Decline", settings: "Analytics preferences"
  };
  const path = location.pathname.replace(/index\.html$/, "");
  const safePage = ["/","/index-es","/work","/work-es","/webs","/webs-es","/game","/game-es"].includes(path.replace(/\.html$/, ""));
  if (!safePage) return;
  let started = false;
  let paused = false;
  let current = null;
  const read = () => { try { return localStorage.getItem(storageKey); } catch (_) { return current; } };
  function save(value) { current = value; try { localStorage.setItem(storageKey, value); } catch (_) {} }
  window[disableKey] = true;
  function setConsent(value) {
    if (typeof window.gtag === "function") window.gtag("consent", "update", {
      analytics_storage: value, ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied"
    });
  }
  function stop() { window[disableKey] = true; if (started) setConsent("denied"); }
  function cleanReferrer() {
    try { return document.referrer ? new URL(document.referrer).origin : ""; } catch (_) { return ""; }
  }
  function start() {
    if (!safePage || paused || read() !== "allow") return;
    window[disableKey] = false;
    if (started) { setConsent("granted"); return; }
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    setConsent("granted");
    window.gtag("js", new Date());
    const page = { page_location: location.origin + path, page_referrer: cleanReferrer(), page_title: document.title };
    window.gtag("config", ID, { ...page, send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    window.gtag("event", "page_view", { ...page, send_to: ID });
    const tag = document.createElement("script");
    tag.async = true;
    tag.referrerPolicy = "no-referrer";
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ID);
    document.head.appendChild(tag);
  }
  
  document.addEventListener("click", function(event) {
    if (!started || window[disableKey] || read() !== "allow") return;
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    const action = link.protocol === "mailto:" ? "email_click" :
      link.hostname === "www.linkedin.com" ? "linkedin_click" :
      link.origin === location.origin && /\/[^/]*(?:resume|cv)[^/]*\.pdf$/i.test(link.pathname) ? "resume_click" :
      link.origin === location.origin && /^\/(vox|bruma|pulso|nexo|valkiria-demo|rag)\//.test(link.pathname) ? "demo_open" : "";
    if (action) window.gtag("event", action, {send_to:ID, page_location:location.origin+path, page_referrer:cleanReferrer()});
  },true);
  function ui() {
    const existing = document.getElementById("site-analytics-choice");
    if (existing) { existing.remove(); return; }
    const box = document.createElement("section");
    box.id = "site-analytics-choice"; box.setAttribute("role", "region"); box.setAttribute("aria-label", T.title);
    Object.assign(box.style, {position:"fixed",bottom:"16px",left:"16px",right:"16px",maxWidth:"440px",zIndex:"9000",background:"#fff",color:"#222",border:"1px solid #d8d8d8",boxShadow:"0 4px 20px #0002",borderRadius:"8px",padding:"16px",font:"14px/1.45 system-ui,sans-serif",textAlign:"left"});
    const title = document.createElement("strong"); title.textContent = T.title; box.append(title);
    const message = document.createElement("p"); message.textContent = T.message; message.style.margin="8px 0 12px"; box.append(message);
    const buttons = document.createElement("div"); Object.assign(buttons.style,{display:"flex",gap:"8px",flexWrap:"wrap"}); box.append(buttons);
    for (const [value,label] of [["deny",T.decline],["allow",T.accept]]) {
      const button = document.createElement("button"); button.type = "button"; button.textContent = label;
      Object.assign(button.style,{padding:"8px 12px",border:"1px solid #555",borderRadius:"4px",background:"#fff",color:"#222",font:"inherit",cursor:"pointer"});
      button.addEventListener("click", function(){ save(value); box.remove(); if(value==="allow") start(); else stop(); });
      buttons.append(button);
    }
    document.body.append(box);
  }
  function init() {
    const pref = document.createElement("button"); pref.type = "button"; pref.textContent = T.settings;
    Object.assign(pref.style,{border:"0",background:"transparent",color:"inherit",font:"12px/1.4 system-ui,sans-serif",textDecoration:"underline",cursor:"pointer",padding:"6px"});
    pref.addEventListener("click",ui);
    (document.querySelector("footer") || document.body).append(pref);
    if (read() === "allow") start();
    else if (safePage && read() !== "deny") ui();
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded",init,{once:true}); else init();
})();
