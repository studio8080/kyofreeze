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

  function renderCards(locale) {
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
      link.href = source;
      item.append(term, link, node("p", "place-detail", locale.placeNotes[index]));
      return item;
    }));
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
    renderCards(locale);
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
  applyLanguage(supported(url.searchParams.get("lang")) || preferred || "en");
  picker.disabled = false;

  picker.addEventListener("change", () => {
    const language = picker.value;
    if (!Object.hasOwn(locales, language)) return;
    const next = new URL(location.href);
    next.searchParams.set("lang", language);
    history.replaceState(null, "", next);
    applyLanguage(language);
  });
})();
