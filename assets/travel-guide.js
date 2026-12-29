(() => {
  "use strict";

  const locales = window.KYOFREEZE_TRAVEL_COPY;
  const picker = document.getElementById("travel-language");
  const phrases = document.getElementById("travel-phrases");
  const places = document.getElementById("travel-places");
  const terms = [
    ["おおきに", "ōkini"],
    ["おいでやす", "oideyasu"],
    ["おひや", "ohiya"],
    ["おばんざい", "obanzai"],
    ["おつれ", "otsure"],
    ["なんぼ", "nanbo"],
    ["どんつき", "dontsuki"],
    ["ほな", "hona"],
    ["ろおじ", "rōji"],
    ["ぶぶ漬け", "bubuzuke"],
  ];
  const mapStops = [
    ["錦市場", "Nishiki Ichiba", "https://www.kyoto-nishiki.or.jp/en/"],
    ["先斗町", "Pontochō", "https://ja.kyoto.travel/komafuda/show.php?id=2203&lang=en"],
    ["京都市役所", "Kyōto Shiyakusho", "https://www.city.kyoto.lg.jp/sogo/page/0000013364.html"],
  ];

  function supported(tag) {
    if (!tag) return undefined;
    if (Object.hasOwn(locales, tag)) return tag;
    const normalized = tag.toLowerCase();
    if (normalized === "zh" || normalized.startsWith("zh-")) {
      const script = normalized.split("-")[1];
      if (script === "hans" || script === "hant") return script === "hant" ? "zh-Hant" : "zh-Hans";
      return /(?:^|-)(hant|tw|hk|mo)(?:-|$)/.test(normalized) ? "zh-Hant" : "zh-Hans";
    }
    const base = normalized.split("-")[0];
    if (base === "pt") return "pt-BR";
    return Object.hasOwn(locales, base) ? base : undefined;
  }

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function renderCards(locale, language) {
    phrases.replaceChildren(...terms.map(([word, reading], index) => {
      const item = node("li", "phrase");
      const term = node("h3", "", word);
      term.lang = "ja";
      const pronunciation = node("p", "romanization", reading);
      pronunciation.lang = "ja-Latn";
      item.append(term, pronunciation, node("p", "phrase-detail", locale.phraseNotes[index]));
      return item;
    }));

    places.replaceChildren(...mapStops.map(([word, reading, source], index) => {
      const item = node("li", "place");
      const term = node("h3", "", word);
      term.lang = "ja";
      const link = node("a", "place-name", reading);
      link.href = language === "en" && source === "https://www.city.kyoto.lg.jp/sogo/page/0000013364.html"
        ? "https://kyoto.travel/en/destinations/kyoto-city-office/"
        : source;
      item.append(term, link, node("p", "place-detail", locale.placeNotes[index]));
      return item;
    }));
  }

  const prints = {
    "おいでやす": "oideyasu",
    "おこしやす": "okoshiyasu",
    "おおきに": "ookini",
    "ほな": "hona",
    "ごめんやす": "gomen-yasu",
    "なんぼ": "nanbo",
    "かんにん": "kannin",
    "おばんざい": "obanzai",
    "おつれ": "otsure-washi",
    "おあげさん": "oage-san",
    "おこうこ": "okouko",
    "おひや": "ohiya",
    "どんつき": "dontsuki",
    "上がる": "agaru",
    "下る": "sagaru",
    "西入る": "nishi-iru",
    "東入る": "higashi-iru",
    "先斗町": "pontocho",
    "ねき": "neki",
    "炊いたん": "taitan",
    "ろおじ": "rooji",
    "辻子": "zushi",
    "ばったり床几": "battari-shogi",
    "おしょらいさん": "oshoraisan"
  };
  const dictionary = new Map(window.KYOFREEZE_TERMS.map(t => [t.k, t]));

  function localLesson(tag) {
    const l = window.KYO_LABELS[tag], ja = tag === "ja";
    const source = window.KYOFREEZE_LESSONS.en;
    const vocabulary = window.KYO_MEANINGS;
    const column = vocabulary.languages.indexOf(tag);
    const gloss = word => ja ? dictionary.get(word).choku.replace(/<[^>]+>/g, "") : vocabulary.terms[word][column];
    const note = word => ja ? dictionary.get(word).why.replace(/<[^>]+>/g, "") : window.KYO_CONTEXT[tag][word][0];
    const extra = window.KYO_PAGES[tag];
    const size = source.exercises.length;
    return {
      groups:source.groups.map(group=>group.map(([word,reading])=>[word,reading,gloss(word),note(word)])),
      names:[l.greet,l.food,l.place,l.neighborhood],
      intro:locales[tag].guide.phraseIntro,
      search:l.search,placeholder:l.search,empty:l.empty,
      practice:ja?"会話の練習":extra.practice,
      heading:ja?"場面に合うことばを選びましょう":extra.match,
      retry:l.retry,next:l.next,finish:l.results,correct:"✓ "+l.score,
      results:Array.from({length:size+1},(_,i)=>l.score+" · "+i+" / "+size),
      exercises:source.exercises.map(({options,answer},i)=>({
        options,answer,prompt:gloss(answer),example:answer+" · "+(ja?note(answer):window.KYO_CONTEXT[tag][answer][1]),
        wrong:"✕ → "+answer,progress:(i+1)+" / "+size
      }))
    };
  }

  function renderLesson(language) {
    const data = Object.hasOwn(window.KYOFREEZE_LESSONS,language) ? window.KYOFREEZE_LESSONS[language] : localLesson(language);
    const controls = document.getElementById("lesson-search");
    const practice = document.getElementById("conversation");
    const nav = document.getElementById("practice-link");
    controls.replaceChildren();
    practice.replaceChildren();
    controls.hidden = practice.hidden = nav.hidden = false;
    nav.textContent = data.practice;
    document.querySelector('[data-copy="phraseIntro"]').textContent = data.intro;
    const input = node("input");
    input.type = "search";
    input.placeholder = data.placeholder;
    input.setAttribute("aria-label",data.search);
    const filters = node("div","lesson-actions");
    const empty = node("p","",data.empty);
    empty.setAttribute("role","status");
    controls.append(input,filters,empty);
    let group = 0;
    const ja = language === "ja";
    const translation = word => ja ? "" : window.KYO_CONTEXT[language][word][1];
    const all = data.groups.flat();
    const lookup = new Map(all.map(([word, roman, meaning, usage]) => {
      const t = dictionary.get(word);
      return [word, KyoSearch.index(word, roman + "/" + t.y, [meaning, usage, t.scene, translation(word)])];
    }));
    function find() {
      const query = input.value.trim();
      const entries = query ? KyoSearch.search(all, query, row => lookup.get(row[0])) : data.groups[group];
      Array.from(filters.children).forEach((b,i)=>b.setAttribute("aria-pressed",String(!query && i===group)));
      empty.hidden = entries.length > 0;
      phrases.replaceChildren(...entries.map(([word,roman,meaning,usage])=>{
        const item = node("li","phrase");
        const term = node("h3","",word);
        term.lang = "ja";
        const reading = node("p","romanization",roman);
        reading.lang = "ja-Latn";
        const head = node("div", "phrase-head");
        const title = node("div");
        title.append(term, reading);
        const art = node("img");
        art.alt = "";
        art.width = art.height = 72;
        art.src = "../assets/thumbs/" + prints[word] + ".webp";
        head.append(title, art);
        const example = node("details", "phrase-example");
        const summary = node("summary", "", ja ? "会話例" : window.KYO_PAGES[language].example);
        summary.setAttribute("aria-label", summary.textContent + " · " + word);
        const scene = node("p", "", dictionary.get(word).scene);
        scene.lang = "ja";
        example.append(summary, scene);
        if (!ja) example.append(node("p", "", translation(word)));
        const link = node("a", "", window.KYO_LABELS[language].dict + " →");
        link.href = "../?term=" + encodeURIComponent(word) + "&lang=" + language + "#dict";
        example.append(link);
        item.append(head, node("strong","",meaning), node("p","phrase-detail",usage), example);
        return item;
      }));
    }
    data.names.forEach((name,i)=>{
      const button = node("button","",name);
      button.onclick = () => {group=i; input.value=""; find();};
      filters.append(button);
    });
    input.oninput = find;
    find();

    const title = node("h2","",data.heading);
    title.id = "conversation-title";
    const panel = node("div","lesson-question");
    panel.setAttribute("aria-live","polite");
    panel.tabIndex = -1;
    practice.append(title,panel);
    let score = 0;
    function ask(index) {
      const q = data.exercises[index];
      if (!q) {
        const retry = node("button","",data.retry);
        retry.onclick = () => { score=0; ask(0); panel.focus(); };
        panel.replaceChildren(node("p","",data.results[score]),retry);
        return;
      }
      const options = node("div","lesson-actions");
      const feedback = node("div");
      panel.replaceChildren(node("p","",q.progress),node("h3","",q.prompt),options,feedback);
      q.options.forEach(option=>{
        const b = node("button","",option);
        b.lang = "ja";
        b.onclick = () => {
          const correct = option===q.answer;
          if (correct) score++;
          for (const btn of options.children) {
            btn.disabled=true;
            if (btn.textContent===q.answer) btn.classList.add("answer");
          }
          const next = node("button","",index+1===data.exercises.length ? data.finish : data.next);
          next.onclick = () => {ask(index+1);panel.focus();};
          feedback.append(node("strong","",correct ? data.correct : q.wrong),node("p","",q.example),next);
          next.focus();
        };
        options.append(b);
      });
    }
    ask(0);
  }

  function applyLanguage(language) {
    const locale = locales[language];
    document.documentElement.lang = language;
    document.title = locale.guide.title + " · 京ふれーず";
    document.querySelector('meta[name="description"]').content = locale.guide.intro;
    picker.value = language;
    document.querySelectorAll("[data-copy]").forEach(item => {
      item.textContent = locale.guide[item.dataset.copy];
    });
    document.querySelector("[data-copy-label]").setAttribute("aria-label", locale.guide.guideNav);
    document.querySelector("[data-copy-alt]").alt = locale.guide.mapAlt;
    renderCards(locale, language);
    renderLesson(language);
    const home="../?lang="+encodeURIComponent(language);
    const reading=document.querySelector("#guide-more a");
    reading.href="../words/?lang="+language;
    reading.lang=language;
    reading.removeAttribute("hreflang");
    reading.textContent=language==="ja"?"例文で読む京ことば":window.KYO_PAGES[language].stories;
    document.querySelector(".brand").href=home;
    const back=document.querySelector("footer a");
    back.href=home;
    back.textContent=window.KYO_LABELS[language].title+" ↗";
    const fullMap=document.querySelector('[data-copy="fullMap"]');
    fullMap.href=home+"#map";
    fullMap.textContent=locale.guide.map+" ↗";
    document.dispatchEvent(new CustomEvent("kyofreeze-language-change", { detail: language }));
  }

  picker.replaceChildren(...Object.entries(locales).map(([language, locale]) => {
    const option = node("option", "", locale.name);
    option.value = language;
    option.lang = language;
    return option;
  }));
  const url = new URL(location.href);
  const preferred = (navigator.languages || []).map(supported).find(Boolean);
  let savedLanguage;
  try { savedLanguage = supported(localStorage.getItem("kyofreeze.web.language")); } catch {}
  applyLanguage(supported(url.searchParams.get("lang")) || savedLanguage || preferred || "en");
  picker.disabled = false;

  picker.addEventListener("change", () => {
    const language = picker.value;
    if (!Object.hasOwn(locales, language)) return;
    const next = new URL(location.href);
    next.searchParams.set("lang", language);
    try { localStorage.setItem("kyofreeze.web.language",language); } catch {}
    history.replaceState(null, "", next);
    applyLanguage(language);
  });
})();
