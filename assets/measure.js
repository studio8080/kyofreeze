// Web home only. Do not collect search terms, saved cards or external URLs.
(() => {
  'use strict';
  const origin = 'https://kyofreeze.kokokikaku.com';
  if (location.origin !== origin || !['/', '/index.html'].includes(location.pathname)) return;
  const root = document.getElementById('web-metrics');
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';
  root.hidden = false;
  const id = 'G-3TNNE526MV', key = 'kyofreeze.analytics.v1';
  const status = root.querySelector('output');
  const yes = root.querySelector('[data-choice="on"]');
  const no = root.querySelector('[data-choice="off"]');
  const blocked = () => navigator.doNotTrack === '1' || window.doNotTrack === '1' ||
    navigator.globalPrivacyControl === true;
  const saved = () => { try { return localStorage.getItem(key) === 'on'; } catch { return false; } };
  const allowed = () => !blocked() && saved();
  const disabled = 'ga-disable-' + id;
  let loaded = false;
  const meta = {page_location:origin+'/',page_title:'京ふれーず',page_referrer:''};
  function tag(...args) {
    if (!allowed() || window[disabled]) return;
    window.dataLayer.push(arguments);
  }
  function refresh() {
    const on = allowed();
    window[disabled] = !on;
    yes.disabled = blocked() || on;
    no.disabled = !saved();
    status.textContent = blocked() ? 'ブラウザで停止中 / Blocked' : on ? '許可 / On' : '停止中 / Off';
    if (!on) {
      try {
        for (const part of document.cookie.split(';')) {
          const cookie = part.trim().split('=')[0];
          if (/^kyofreeze_ga(?:_[A-Za-z0-9]+)?$/.test(cookie))
            document.cookie = cookie+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';
        }
      } catch {}
      return;
    }
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    tag('config',id,{...meta,allow_google_signals:false,allow_ad_personalization_signals:false,
      cookie_domain:'none',cookie_prefix:'kyofreeze',cookie_flags:'SameSite=Lax;Secure',cookie_expires:7776000});
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
  }
  for (const button of [yes,no]) button.addEventListener('click',()=>{
    const choice = button.dataset.choice;
    if (choice==='off') window[disabled]=true;
    try { localStorage.setItem(key,choice); }
    catch { status.textContent='設定を保存できません / Cannot save'; return; }
    refresh();
    if (choice==='off' && loaded) location.reload();
  });
  addEventListener('storage', e=>{ if (!e.key || e.key===key) refresh(); });
  addEventListener('pageshow', refresh);
  document.addEventListener('click',e=>{
    try {
      const a = e.target.closest?.('a');
      if (!a || !loaded || !allowed()) return;
      const url = new URL(a.href);
      if (url.origin==='https://play.google.com' && url.pathname==='/store/apps/details' &&
          url.searchParams.get('id')==='com.kokokikaku.kyofreeze')
        tag('event','play_store_click',{...meta,send_to:id});
    } catch {}
  });
  refresh();
})();
