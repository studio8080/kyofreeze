/* Language is a display preference. The Japanese headword is always the storage key. */
const languages = window.KYO_LABELS;
const travel = window.KYOFREEZE_TRAVEL_COPY;
const languageSelect = document.getElementById("language");
const langKey = "kyofreeze.web.language";
const hasLocale = tag => Object.hasOwn(languages, tag) && Object.hasOwn(travel, tag);
const initialLanguage = () => {
  const param = new URL(location.href).searchParams.get("lang");
  if (hasLocale(param)) return param;
  try {
    const saved = localStorage.getItem(langKey);
    if (hasLocale(saved)) return saved;
  } catch {}
  return "ja";
};
let language = initialLanguage(), japanese = language === "ja", L = languages[language];
function meaning(key) {
  const data = window.KYO_MEANINGS;
  return data.terms[key]?.[data.languages.indexOf(language)] || "";
}
const pageText = () => window.KYO_PAGES[language];
const contextFor = key => window.KYO_CONTEXT[language]?.[key] || [];
function appendContext(target,key) {
  const copy=pageText();
  const [usage,example]=contextFor(key);
  const list=target.tagName==="DL";
  for (const [name,text] of [[copy.usage,usage],[copy.example,example]]) {
    if(!text) continue;
    const label=document.createElement(list?"dt":"strong");
    const value=document.createElement(list?"dd":"p");
    label.textContent=name;
    value.textContent=text;
    target.append(label,value);
  }
}
function translateDetail(modal,d) {
  const body = modal.querySelector(".modal-body");
  const notes = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = L.source;
  notes.append(summary);
  for(const section of body.querySelectorAll(".block")){
    section.lang="ja";
    notes.append(section);
  }
  const gloss = document.createElement("p");
  gloss.className = "gloss";
  gloss.textContent = meaning(d.k);
  body.querySelector(".close").setAttribute("aria-label", L.cancel);
  body.querySelector("h2").lang = "ja";
  modal.querySelector(".modal-fuda").lang="ja";
  modal.querySelector(".modal-fuda .lead").lang=language;
  body.querySelector(".save-slip").before(gloss);
  const context = document.createElement("div");
  context.className="translated-example";
  appendContext(context,d.k);
  const related=notes.querySelector(".rel");
  if(related){
    const group=related.closest(".block");
    group.lang=language;
    group.querySelector(".blabel").textContent=pageText().more;
    related.lang="ja";
    context.append(group);
  }
  modal.querySelector(".modal-fuda .lead").textContent=L[d.c];
  body.append(context,notes);
}
const originals = new WeakMap();
function localizePage(){
  const {guide:g,name}=travel[language];
  const one = selector => document.querySelector(selector);
  const set = (item,value,attribute) => {
    const el = typeof item === "string" ? one(item) : item;
    if(!el) return;
    if(!originals.has(el)) originals.set(el,new Map());
    const saved=originals.get(el);
    if(!saved.has(attribute)) saved.set(attribute,attribute ? el.getAttribute(attribute) : el.innerHTML);
    if(attribute){
      if(japanese && saved.get(attribute)===null) el.removeAttribute(attribute);
      else el.setAttribute(attribute,japanese ? saved.get(attribute) : value);
    }else if(japanese) el.innerHTML=saved.get(attribute);
    else el.textContent=value;
  };
  function caption(selector,value){
    const el = one(selector);
    const text = [...el.childNodes].find(n=>n.nodeType===3 && n.nodeValue.trim());
    if(!originals.has(text)) originals.set(text,text.nodeValue);
    text.nodeValue=japanese ? originals.get(text) : value;
  }
  document.documentElement.lang=language;
  set('meta[name="description"]',g.intro,"content");
  languageSelect.value=language;
  languageSelect.title=name;
  languageSelect.setAttribute("aria-label",g.language+" / Language");
  for(const id of ["dict","map","quiz","notebook"]){
    const label=id==="notebook" ? L.book : L[id];
    caption('.primary-nav [data-view="'+id+'"]',label);
    set('[data-settings-view="'+id+'"]',label);
    set('.evening a[href="#'+id+'"]',label);
  }
  set("title",L.title+" | 京ふれーず");
  set("#jumpMain",g.skip);
  set(".primary-nav",L.title,"aria-label");
  set(".site-settings-links",L.title,"aria-label");
  set(".hero-character","Kotoha","alt");
  set("#chips",L.search,"aria-label");
  set(".layout-buttons",L.cards+" / "+L.list,"aria-label");
  set(".shelves",L.list,"aria-label");
  set("#mapCanvas",g.map,"aria-label");
  set("#mapStopList",L.cards,"aria-label");
  set(".quiz-name","Kotoha");
  set(".opening h1",L.title);
  set(".kicker-web","Kyoto · 142");
  set(".intro-web",g.intro);
  set("#q",L.search,"placeholder");
  set("#q",L.search,"aria-label");
  set("#lookup button",L.search,"aria-label");
  set(".index-rail h2",L.list);
  caption(".small-filter",L.list);
  set("#categoryPicker",L.list,"aria-label");
  set("#tabs",L.list,"aria-label");
  set("#resetSearch",L.clear);
  for(const [id,label] of [["tiles",L.cards],["rows",L.list]]){
    caption("#"+id,label);
    set("#"+id,label,"aria-label");
  }
  for(const [id,label] of [["shareSite",L.share],["openSettings",L.settings]]){
    set("#"+id,label,"aria-label");
    set("#"+id,label,"title");
  }
  set("#settingsTitle",L.settings);
  set(".site-settings-head button",L.cancel);
  caption(".site-settings label",L.large);
  set(".map-head h2",g.map);
  set(".map-head p",g.mapAlt);
  set(".map-note",g.mapCaption);
  set("#mapWalkControls",L.map,"aria-label");
  set(".quiz-badge",L.title);
  set(".quiz-intro h2",L.quiz);
  set(".quiz-intro p",L.hint);
  set("#notebook",L.book,"aria-label");
  set(".publisher h2",L.by);
  set(".publisher-info p","Koko Kikaku · Kyoto, Japan");
  set(".publisher-info nav a","Koko Kikaku Games & Apps ↗");
  set(".publisher-info nav a:last-child",L.support);
  one(".publisher-info nav a:last-child").href="support.html?lang="+language;
  set(".download strong","Kyoto Phrasebook · Android");
  const play=one(".download a");
  set(play,"Google Play ↗");
  set(play,language,"lang");
  set(play,"https://play.google.com/store/apps/details?id=com.kokokikaku.kyofreeze&hl="+language,"href");
  set(".colophon p",japanese?"":pageText().nuance);
  set(".colophon a","© 2026 Koko Kikaku / Kyoto Phrasebook");
  set(".lantern p",L.title);
  for(const [i,label] of [L.title,g.guideNav,L.support].entries()){
    const nav=document.querySelectorAll(".foot-columns nav")[i];
    set(nav,label,"aria-label");
    set(nav.querySelector("h2"),label);
  }
  for(const [file,label] of [["support",L.support],["privacy",L.privacy],["terms",L.terms]]){
    const link=one('.evening a[href^="'+file+'.html"]');
    link.textContent=label;
    link.href=file+".html?lang="+language;
  }
  for(const a of document.querySelectorAll('a[href^="guide/"]:not([href^="guide/de/"])')){
    const fragment=a.hash;
    a.href="guide/?lang="+language+fragment;
    a.lang=language;
    a.textContent=fragment ? g.directions : g.guideNav;
  }
  set(".lexicon-links summary",g.language+" · 15");
  for(const a of document.querySelectorAll('a[href^="lexicon/"]:not([hreflang])')){
    a.href="lexicon/"+language+"/";
    set(a,L.list+" · 142");
  }
  for(const a of document.querySelectorAll('a[href^="words/"]')){
    a.lang=language;
    const directory=a.getAttribute("href").split("?")[0];
    a.href=directory+"?lang="+language;
    set(a,japanese?"":directory==="words/"?pageText().stories:pageText().address);
  }
  document.querySelector(".home-logo span").lang="ja";
  document.querySelector("#chips").lang="ja";
  for(const link of document.querySelectorAll('.home-logo,.lantern a')){
    link.href="./?lang="+language;
  }
  renderFilters();
  render();
  if (mapCanvasEl.dataset.ready) {
    for(const btn of mapWalkControls.children)btn.textContent=walkName(btn.dataset.walk);
    showMapWalk(activeWalk);
  }
  if (quizState) renderQuiz();
  if(activeView==="notebook") notebook.show(true);
  document.dispatchEvent(new CustomEvent("kyofreeze-language-change",{detail:language}));
}
function setupLanguages(){
  languageSelect.replaceChildren(...Object.entries(travel).filter(([tag])=>hasLocale(tag)).map(([tag,loc])=>{
    const opt=new Option(loc.name,tag);
    opt.lang=tag;
    return opt;
  }));
  languageSelect.onchange=()=>{
    const tag=languageSelect.value;
    if(!hasLocale(tag)) return;
    language=tag;
    L=languages[tag];
    japanese=tag==="ja";
    try {localStorage.setItem(langKey,tag);}catch{}
    const url=new URL(location.href);
    url.searchParams.set("lang",tag);
    if(url.hash==="#map-en") url.hash="map";
    history.replaceState(history.state,"",url);
    localizePage();
  };
  localizePage();
}
