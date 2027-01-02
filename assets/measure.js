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
  // [question, allow, decline, details]. Both answers look the same. No answer means nothing is sent.
  const words = {
    ja:['ページの改善のため、Google アナリティクス（Cookieを使用）で閲覧の様子を確認してもよいですか？ 検索した言葉や保存した札は送りません。','許可する','許可しない','くわしく'],
    en:['May we use Google Analytics (with cookies) to see how this page is used and improve it? Your searches and saved cards are never sent.','Allow','Don’t allow','Details'],
    'zh-Hans':['为了改进页面，可以使用 Google Analytics（使用 Cookie）了解浏览情况吗？您搜索的词语和保存的卡片不会被发送。','允许','不允许','详情'],
    'zh-Hant':['為了改善頁面，可以使用 Google Analytics（使用 Cookie）了解瀏覽情況嗎？您搜尋的詞語和儲存的卡片不會被傳送。','允許','不允許','詳情'],
    ko:['페이지 개선을 위해 Google 애널리틱스(쿠키 사용)로 이용 현황을 확인해도 될까요? 검색한 말과 저장한 카드는 전송하지 않습니다.','허용','허용 안 함','자세히'],
    fr:['Pouvons-nous utiliser Google Analytics (avec des cookies) pour comprendre l’utilisation de cette page et l’améliorer ? Vos recherches et vos cartes enregistrées ne sont jamais envoyées.','Autoriser','Refuser','Détails'],
    de:['Dürfen wir mit Google Analytics (mit Cookies) sehen, wie diese Seite genutzt wird, um sie zu verbessern? Suchbegriffe und gespeicherte Karten werden nie übertragen.','Erlauben','Ablehnen','Details'],
    es:['¿Podemos usar Google Analytics (con cookies) para saber cómo se usa esta página y mejorarla? Tus búsquedas y tarjetas guardadas nunca se envían.','Permitir','No permitir','Detalles'],
    it:['Possiamo usare Google Analytics (con cookie) per capire come viene usata questa pagina e migliorarla? Le ricerche e le carte salvate non vengono mai inviate.','Consenti','Rifiuta','Dettagli'],
    'pt-BR':['Podemos usar o Google Analytics (com cookies) para entender como esta página é usada e melhorá-la? Suas buscas e cartões salvos nunca são enviados.','Permitir','Recusar','Detalhes'],
    nl:['Mogen we Google Analytics (met cookies) gebruiken om te zien hoe deze pagina wordt gebruikt en die te verbeteren? Je zoekopdrachten en bewaarde kaarten worden nooit verzonden.','Toestaan','Weigeren','Details'],
    pl:['Czy możemy używać Google Analytics (z plikami cookie), aby sprawdzać, jak ta strona jest używana, i ją ulepszać? Wyszukiwania i zapisane karty nigdy nie są wysyłane.','Zezwól','Odmów','Szczegóły'],
    id:['Bolehkah kami memakai Google Analytics (dengan cookie) untuk melihat penggunaan halaman ini dan memperbaikinya? Pencarian dan kartu yang Anda simpan tidak pernah dikirim.','Izinkan','Tolak','Detail'],
    vi:['Chúng tôi có thể dùng Google Analytics (có cookie) để biết trang này được sử dụng thế nào và cải thiện không? Nội dung tìm kiếm và thẻ đã lưu không bao giờ được gửi đi.','Cho phép','Từ chối','Chi tiết'],
    th:['ขอใช้ Google Analytics (ใช้คุกกี้) เพื่อดูการใช้งานหน้านี้และนำไปปรับปรุงได้ไหม คำค้นหาและการ์ดที่บันทึกไว้จะไม่ถูกส่งออกไป','อนุญาต','ไม่อนุญาต','รายละเอียด']
  };
  const unanswered = () => { try { return localStorage.getItem(key) === null; } catch { return false; } };
  const nav = document.querySelector('.primary-nav');
  let ask = null;
  // On phones the four tabs are fixed to the bottom. Stay above them.
  function place() {
    if (ask) ask.style.bottom = (nav && getComputedStyle(nav).position === 'fixed' ? nav.offsetHeight : 0) + 'px';
  }
  function draw() {
    const page = document.documentElement.lang, lang = Object.hasOwn(words,page) ? page : 'en';
    const wanted = unanswered() && !blocked();
    if (ask && wanted && ask.dataset.page === page) return;
    const inert = ask?.inert;
    ask?.remove();
    ask = null;
    if (!wanted) return;
    const [question,allow,decline,details] = words[lang];
    ask = document.createElement('section');
    ask.id = 'web-question';
    ask.lang = lang;
    ask.dataset.page = page;
    ask.inert = Boolean(inert);
    ask.setAttribute('aria-label', lang === 'ja' ? 'アクセス解析の確認' : 'Analytics');
    const text = document.createElement('p'), more = document.createElement('a'), row = document.createElement('div');
    more.href = 'privacy.html'+(lang === 'ja' ? '' : '?lang='+encodeURIComponent(page))+'#web-analytics';
    more.textContent = details;
    text.append(question+' ',more);
    for (const [choice,label] of [['on',allow],['off',decline]]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click',()=>choose(choice));
      row.append(button);
    }
    const style = document.createElement('style');
    style.textContent = '#web-question{position:sticky;bottom:0;z-index:60;box-sizing:border-box;width:100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 18px;'+
      'padding:10px 16px;background:#fffdf7;border-top:1px solid #17383540;color:#1b3436;font-size:13px;line-height:1.6}'+
      '#web-question p{margin:0;max-width:46em}#web-question a{color:#13665e;white-space:nowrap}#web-question div{display:flex;gap:8px}'+
      '#web-question button{min-width:108px;min-height:44px;padding:0 16px;border:1px solid #13665e;border-radius:8px;background:#fffdf7;color:#13514b;font:inherit;font-weight:700;cursor:pointer}'+
      '#web-question button:hover{background:#eef3ea}#web-question :focus-visible{outline:3px solid #13665e;outline-offset:2px}@media print{#web-question{display:none}}';
    ask.append(style,text,row);
    document.body.append(ask);
    place();
  }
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
    draw();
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
  function choose(choice) {
    if (choice==='off') window[disabled]=true;
    try { localStorage.setItem(key,choice); }
    catch { status.textContent='設定を保存できません / Cannot save'; return; }
    refresh();
    if (choice==='off' && loaded) location.reload();
  }
  for (const button of [yes,no]) button.addEventListener('click',()=>choose(button.dataset.choice));
  document.addEventListener('kyofreeze-language-change',draw);
  addEventListener('resize',place);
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
