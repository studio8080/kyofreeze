// Enhance the original documents in place. The Japanese source stays readable without scripts.
(() => {
  const script = document.currentScript;
  const root = new URL("../", script.src);
  const section = script.dataset.page;
  const names = window.KYOFREEZE_TRAVEL_COPY;
  const labels = window.KYO_LABELS;
  const key = "kyofreeze.web.language";
  const url = new URL(location.href);
  const supported = tag => Object.hasOwn(names, tag) && Object.hasOwn(labels, tag);
  const stored = () => { try { return localStorage.getItem(key); } catch {} };
  const fixed = section === "lexicon" || section === "german";
  const defaultTag = document.documentElement.lang;
  const englishAnchor = ["#english", "#support-en"].includes(url.hash);
  const requested = url.searchParams.get("lang");
  if (fixed && supported(requested) && requested !== defaultTag) {
    const page = section === "lexicon" ? "lexicon/" + requested + "/" : "guide/?lang=" + requested;
    location.replace(new URL(page + url.hash, root));
    return;
  }
  const lang = fixed ? defaultTag : [url.searchParams.get("lang"), englishAnchor && "en", stored(), defaultTag].find(supported);
  const l = labels[lang], g = names[lang].guide, copy = window.KYO_PAGES?.[lang];
  const main = document.querySelector("main");
  function element(tag, text) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    return item;
  }
  function local(path, tag = lang) {
    const link = new URL(path, root);
    link.searchParams.set("lang", tag);
    return link.href;
  }
  function anchor(href, label) {
    const a = element("a", label);
    a.href = href;
    return a;
  }
  const control = element("label");
  control.className = "page-picker";
  const select = element("select");
  select.id = "language";
  select.setAttribute("aria-label", g.language + " / Language");
  for (const [tag, data] of Object.entries(names)) {
    const option = new Option(data.name, tag);
    option.lang = tag;
    select.add(option);
  }
  select.value = lang;
  control.append(g.language, select);
  select.onchange = () => {
    const tag = select.value;
    if (!supported(tag)) return;
    try { localStorage.setItem(key, tag); } catch {}
    if (section === "lexicon") return location.assign(new URL("lexicon/" + tag + "/" + url.hash, root));
    if (section === "german") return location.assign(local("guide/" + url.hash, tag));
    if (englishAnchor) url.hash = "";
    url.searchParams.set("lang", tag);
    location.replace(url);
  };
  if (fixed) {
    const header = document.querySelector(section === "lexicon" ? "header" : ".header-inner");
    header.classList.add("language-header");
    if (section === "german") header.lastElementChild.remove();
    header.append(control);
    return;
  }
  function heading(text) {
    document.title = text + " | 京ふれーず";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = text + " · " + l.title;
  }
  function renderInfo() {
    const title = l[section];
    heading(title);
    const content = element("article");
    content.className = "info-content";
    const top = anchor(local("./"), "京ふれーず");
    top.lang = "ja";
    content.append(top, element("h1", title));
    if (section !== "support") {
      const original = anchor(local(location.pathname, "ja"), "日本語");
      original.lang = "ja";
      const notice = element("p", copy.reference + " ");
      notice.className = "reference";
      notice.append(original);
      const date = new Date(section === "terms" ? "2026-12-02T12:00Z" : "2026-12-13T12:00Z");
      content.append(element("time",date.toLocaleDateString(lang,{dateStyle:"long",timeZone:"UTC"})), notice);
    }
    const add = (title, message, id) => {
      const group = element("section");
      if (id) group.id = id;
      group.append(element("h2", title),element("p", message));
      content.append(group);
      return group;
    };
    if (section === "support") {
      if (lang==="en") content.id = "support-en";
      add(l.cards + " · " + l.share, copy.help[0]);
      const restore = add(copy.restore, copy.help[1], "restore-purchase");
      const path = element("p", "⚙ → ことはと購入 → 購入を復元");
      path.lang = "ja";
      restore.append(path);
      add(copy.contact, copy.help[2], "contact");
    } else if (section === "terms") {
      [l.title,copy.sharing,copy.purchases,l.backup].forEach((title,i)=>add(title,copy.terms[i]));
    } else {
      if (lang==="en") content.id = "english";
      [copy.device,copy.purchases,"Android",copy.sharing,copy.contact,"Web"].forEach((title,i)=>{
        const group = add(title,copy.privacy[i]);
        if (i === 2) group.append(anchor("https://policies.google.com/privacy?hl="+lang, "Google · "+l.privacy+" ↗"));
      });
    }
    const nav = element("nav");
    nav.setAttribute("aria-label",l.title);
    for(const file of ["support","privacy","terms"]) {
      if (section !== file) nav.append(anchor(local(file+".html"),l[file]));
    }
    nav.append(anchor(local("guide/"),g.guideNav),anchor(local("./"),l.title));
    content.append(anchor("mailto:studio@kokokikaku.com","studio@kokokikaku.com"), nav);
    const metrics = document.getElementById("web-analytics");
    if (metrics) content.append(metrics);
    main.replaceChildren(content);
  }
  function renderArticles(){
    // The word notes are written in Japanese only; other languages use the translated usage text.
    main.querySelector(".facts")?.remove();
    const ids = ["ookini","oideyasu","okoshiyasu","bubuzuke","you-iwanwa","hannari","dontsuki","directions"];
    const termInfo = word => window.KYO_MEANINGS.terms[word]?.[window.KYO_MEANINGS.languages.indexOf(lang)];
    const linkId = href => new URL(href).pathname.replace(/index\.html$/,"").split("/").filter(Boolean).at(-1);
    const idx = ids.indexOf(linkId(location.href));
    const h1 = main.querySelector("h1");
    const title = idx < 0 ? copy.stories : idx === 7 ? copy.address : h1.textContent;
    heading(title + (idx < 0 ? "" : " · "+copy.stories));
    h1.textContent = title;
    if (idx >= 0 && idx !== 7) h1.lang = "ja";
    h1.parentNode.replaceChildren(h1,idx < 0 ? l.title : idx === 7 ? g.directions : termInfo(title));
    main.querySelectorAll("main > a")[1].textContent = copy.stories;
    if (idx >= 0) main.querySelector("main > p").textContent = copy.articles[idx];
    for(const row of main.querySelectorAll("nav a strong")) {
      const direction = linkId(row.parentNode.href) === "directions";
      const desc = direction ? g.directions : termInfo(row.textContent);
      if (direction) row.textContent = copy.address;
      else row.lang = "ja";
      row.nextElementSibling.textContent = desc;
    }
    for(const nav of main.querySelectorAll("nav")) nav.setAttribute("aria-label",copy.stories);
    for(const item of main.querySelectorAll("section")){
      const card = item.querySelector("a");
      const term = new URL(card.href).searchParams.get("term");
      item.querySelector("h2").textContent = idx === 7 ? term + " · " + termInfo(term) : copy.example;
      const quote = item.querySelector("blockquote");
      quote.lang = "ja";
      const translated = element("p",window.KYO_CONTEXT[lang][term][1]);
      translated.title = copy.translation;
      quote.after(translated);
      card.textContent = term + " · "+l.dict+" ↗";
    }
    const related = main.querySelector("main > h2");
    if (related) related.textContent = copy.more;
    main.querySelector("p small").textContent = copy.nuance;
    for(const link of main.querySelectorAll("a")) {
      if (link.hash==="#quiz") link.textContent=l.quiz+" ↗";
      if (link.hash==="#map") link.textContent=g.map+" ↗";
      if (link.hostname==="kokokikaku.com") link.textContent="Koko Kikaku";
      if (link.hostname==="play.google.com"){
        link.textContent="Android · Google Play ↗";
        const dest = new URL(link.href);
        dest.searchParams.delete("gl");
        dest.searchParams.set("hl",lang);
        link.href=dest;
      }
      if (link.pathname.endsWith("/lexicon/ja/")){
        link.href=new URL("lexicon/"+lang+"/",root);
        link.textContent=l.title+" · 142";
      } else if (link.hasAttribute("lang") && link.lang==="en") link.remove();
    }
  }
  function renderDevelopment() {
    const d = copy.dev;
    const first = main.querySelector(".panel");
    first.querySelector("h1").textContent = copy.development;
    heading(copy.development);
    first.querySelector(".badge").textContent=d[0];
    first.querySelector(".sub").textContent="京ふれーず · Expo";
    first.querySelectorAll(".link").forEach((link,i)=>link.textContent=["Expo ↗",l.support,l.privacy][i]);
    main.querySelector(".panel + .panel").replaceChildren(element("h2",l.title),element("p",d[1]));
    main.querySelectorAll(".item").forEach((item,i)=>{
      item.querySelector("b").textContent=d[i<2?2:i===2?3:4];
      item.querySelector("p").textContent=d[5+i];
    });
  }
  if (lang !== "ja") {
    document.documentElement.lang=lang;
    if (section==="words") renderArticles();
    else if (section==="dev") renderDevelopment();
    else renderInfo();
  }
  for (const link of main.querySelectorAll("a[href]")){
    if (link.origin!==location.origin || link.getAttribute("href").startsWith("#") || link.pathname.includes("/lexicon/")) continue;
    const target = new URL(link.href);
    if(!target.searchParams.has("lang")) target.searchParams.set("lang",lang);
    link.href=target.href;
  }
  main.prepend(control);
  if (url.hash) document.getElementById(url.hash.slice(1))?.scrollIntoView();
})();
