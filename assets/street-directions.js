(() => {
  "use strict";

  // Matches the four address examples in mobile/lib/streetDirectionData.ts.
  const questions = [
    {
      address: "寺町通御池上る", reading: "Teramachi-dōri Oike agaru",
      direction: "north", term: "上がる", word: "上る", romaji: "agaru",
      vertical: { ja: "寺町通", en: "Teramachi St." },
      horizontal: { ja: "御池通", en: "Oike St." },
      explanation: {
        ja: "「上る（あがる）」は北。寺町通と御池通の交差点から寺町通を北へ。京都市役所の住所です。",
        en: "Agaru means north. From the Teramachi–Oike crossing, follow Teramachi Street north. This is part of Kyoto City Hall’s address.",
      },
      source: "https://www.city.kyoto.lg.jp/sogo/page/0000013364.html",
    },
    {
      address: "四条通烏丸東入", reading: "Shijō-dōri Karasuma higashi-iru",
      direction: "east", term: "東入る", word: "東入", romaji: "higashi-iru",
      vertical: { ja: "烏丸通", en: "Karasuma St." },
      horizontal: { ja: "四条通", en: "Shijō St." },
      explanation: {
        ja: "「東入（ひがしいる）」は東。四条烏丸の交差点から、四条通に沿って東へ進みます。",
        en: "Higashi-iru means east. From the Shijō–Karasuma crossing, stay on Shijō Street and head east.",
      },
      source: "https://www.tonoichi.co.jp/access/kyoto/",
    },
    {
      address: "烏丸通御池下る", reading: "Karasuma-dōri Oike sagaru",
      direction: "south", term: "下る", word: "下る", romaji: "sagaru",
      vertical: { ja: "烏丸通", en: "Karasuma St." },
      horizontal: { ja: "御池通", en: "Oike St." },
      explanation: {
        ja: "「下る（さがる）」は南。烏丸御池の交差点から、烏丸通を南へ。虎屋町の住所にも見られます。",
        en: "Sagaru means south. From Karasuma–Oike, follow Karasuma Street south. This wording appears in a Toraya-chō address.",
      },
      source: "https://www.pref.kyoto.jp/anshin/documents/r6seven.pdf#page=3",
    },
    {
      address: "三条通烏丸西入", reading: "Sanjō-dōri Karasuma nishi-iru",
      direction: "west", term: "西入る", word: "西入", romaji: "nishi-iru",
      vertical: { ja: "烏丸通", en: "Karasuma St." },
      horizontal: { ja: "三条通", en: "Sanjō St." },
      explanation: {
        ja: "「西入（にしいる）」は西。三条烏丸から三条通を西へ。南側に三条烏丸御所跡の石碑があります。",
        en: "Nishi-iru means west. From Sanjō–Karasuma, follow Sanjō Street west. A stone marker on the south side marks a former palace site.",
      },
      source: "https://www2.city.kyoto.lg.jp/somu/rekishi/fm/ishibumi/html/na028.html",
    },
  ];

  const directions = [
    { id: "north", arrow: "↑", ja: "北", en: "North" },
    { id: "east", arrow: "→", ja: "東", en: "East" },
    { id: "south", arrow: "↓", ja: "南", en: "South" },
    { id: "west", arrow: "←", ja: "西", en: "West" },
  ];

  const copy = {
    ja: {
      title: "ことはと住所を読む",
      intro: "京都の実際の住所を読んで、交差点から進む方向を選びます。全4問。",
      languages: "クイズの言語", start: "道案内を練習する", close: "練習を閉じる",
      sketch: "北を上にした交差点の略図", from: "出発", vertical: "南北", horizontal: "東西",
      right: "その方向です", wrong: "進む方向を確かめましょう",
      source: "住所の出典（別タブ）", map: "洛中地図の札を読む",
      next: "次の住所へ", review: "おさらいを見る",
      results: "方角のおさらい", restart: "もう一度練習する",
    },
    en: {
      title: "Read Kyoto addresses",
      intro: "Read four real Kyoto addresses with Kotoha and choose which way to go from the crossing.",
      languages: "Quiz language", start: "Practise directions", close: "Close practice",
      sketch: "Crossing diagram with north at the top", from: "Start", vertical: "North–south", horizontal: "East–west",
      right: "That’s the right way", wrong: "Check the direction",
      source: "Address source (new tab)", map: "Read the map card in Japanese",
      next: "Next address", review: "Review directions",
      results: "Directions at a glance", restart: "Practise again",
    },
  };

  const quiz = document.getElementById("street-directions");
  const panel = document.getElementById("street-questions");
  const toggle = quiz.querySelector('[data-street-action="toggle"]');
  const languageGroup = quiz.querySelector(".street-languages");
  const languageButtons = quiz.querySelectorAll("[data-street-language]");
  const dictionary = quiz.hasAttribute("data-dictionary-quiz");
  const travelLocales = quiz.hasAttribute("data-travel-quiz") || dictionary ? window.KYOFREEZE_TRAVEL_COPY : null;
  let language = travelLocales ? document.documentElement.lang : "ja";
  let expanded = false;
  let step = 0;
  let answer = "";

  function button(label, action, secondary = false) {
    const style = secondary ? "street-button street-secondary" : "street-button";
    return `<button type="button" class="${style}" data-street-action="${action}">${label}</button>`;
  }

  function directionLabel(direction) {
    return travelLocales?.[language].quiz?.directionNames[direction.id] ?? direction[language];
  }

  function renderQuestion(question, labels) {
    const roadLanguage = language === "ja" ? "ja" : "en";
    const options = directions.map(direction => {
      let state = "";
      if (answer && direction.id === question.direction) state = " is-correct";
      else if (answer === direction.id) state = " is-wrong";
      return `<button class="street-choice${state}" type="button" data-direction="${direction.id}"${answer ? " disabled" : ""}>
        <span aria-hidden="true">${direction.arrow}</span> ${directionLabel(direction)}
      </button>`;
    }).join("");

    const feedback = answer ? `
      <div class="street-feedback">
        <h4 tabindex="-1" data-street-feedback>${answer === question.direction ? labels.right : labels.wrong}</h4>
        <p>${travelLocales?.[language].quiz?.explanations[step] ?? question.explanation[language]}</p>
        <a href="${question.source}" target="_blank" rel="noopener noreferrer">${labels.source} ↗</a>
        <div class="street-actions">
          ${button(step + 1 < questions.length ? labels.next : labels.review, "next")}
          ${button(labels.map, "map", true)}
        </div>
      </div>` : "";

    return `
      <div class="street-prompt">
        <p class="street-progress">${step + 1} / ${questions.length}</p>
        <h4 tabindex="-1" data-street-prompt${language !== "ja" ? ' aria-describedby="street-question-reading"' : ""}><span lang="ja">${question.address}</span></h4>
        ${language !== "ja" ? `<p id="street-question-reading" class="street-reading" lang="ja-Latn">${question.reading}</p>` : ""}
      </div>
      <figure class="street-sketch">
        <figcaption>${labels.sketch}</figcaption>
        <div class="street-crossing">${options}<span class="street-start">${labels.from}</span></div>
        <p class="street-roads"><span>↕ ${labels.vertical} · ${question.vertical[roadLanguage]}</span>
          <span>↔ ${labels.horizontal} · ${question.horizontal[roadLanguage]}</span></p>
      </figure>${feedback}`;
  }

  function render() {
    const locale = travelLocales?.[language];
    const labels = locale ? { ...(locale.quiz?.labels ?? copy[language]), map: locale.guide.map } : copy[language];
    quiz.lang = language;
    languageGroup?.setAttribute("aria-label", labels.languages || locale?.guide.language);
    if (dictionary && languageGroup) languageGroup.hidden = !["ja","en"].includes(language);
    languageButtons.forEach(item => item.setAttribute("aria-pressed", String(item.dataset.streetLanguage === language)));
    quiz.querySelectorAll("[data-street-copy]").forEach(item => {
      item.textContent = labels[item.dataset.streetCopy];
    });
    toggle.textContent = expanded ? labels.close : labels.start;
    toggle.setAttribute("aria-expanded", String(expanded));
    panel.hidden = !expanded;
    if (!expanded) {
      panel.replaceChildren();
    } else if (questions[step]) {
      panel.innerHTML = renderQuestion(questions[step], labels);
    } else {
      const rules = questions.map(question => {
        const direction = directions.find(item => item.id === question.direction);
        return `<li><span lang="ja">${question.word}</span>${language !== "ja" ? ` <span lang="ja-Latn">(${question.romaji})</span>` : ""} → ${directionLabel(direction)}</li>`;
      }).join("");
      panel.innerHTML = `<h4 tabindex="-1" data-street-prompt>${labels.results}</h4>
        <ul class="street-review">${rules}</ul>${button(labels.restart, "restart")}`;
    }
  }

  quiz.addEventListener("click", event => {
    const languageButton = event.target.closest("[data-street-language]");
    if (languageButton) {
      language = languageButton.dataset.streetLanguage;
      history.replaceState(null, "", language === "en" ? "#map-en" : "#map");
      render();
      return;
    }

    const choice = event.target.closest("button[data-direction]");
    if (choice && !answer) {
      answer = choice.dataset.direction;
      render();
      panel.querySelector("[data-street-feedback]")?.focus();
      return;
    }

    const action = event.target.closest("[data-street-action]")?.dataset.streetAction;
    if (action === "map") {
      if (travelLocales && !dictionary) {
        const heading = document.getElementById("map-title");
        heading.tabIndex = -1;
        heading.focus();
        heading.scrollIntoView({ block: "start" });
        return;
      }
      showMapSpot(questions[step].term);
      const cardTitle = document.querySelector("#mapPanel h3");
      cardTitle?.setAttribute("tabindex", "-1");
      cardTitle?.focus();
      return;
    }

    if (action === "toggle") expanded = !expanded;
    else if (action === "next") step += 1;
    else if (action === "restart") step = 0;
    else return;

    if (action !== "toggle") answer = "";
    render();
    if (expanded) panel.querySelector("[data-street-prompt]")?.focus();
  });

  function syncLocation() {
    if (location.hash !== "#map" && location.hash !== "#map-en") return;
    language = location.hash === "#map-en" ? "en" : "ja";
    render();
  }

  quiz.hidden = false;
  if (dictionary && location.hash==="#map-en") {
    language="en";
    expanded=true;
  }
  if (travelLocales) {
    document.addEventListener("kyofreeze-language-change", event => {
      if (!Object.hasOwn(travelLocales, event.detail)) return;
      language = event.detail;
      render();
    });
    render();
    return;
  }
  if (location.hash === "#map-en") {
    expanded = true;
    syncLocation();
    quiz.scrollIntoView({ block: "start" });
    panel.querySelector("[data-street-prompt]")?.focus();
  } else {
    render();
  }
  window.addEventListener("hashchange", syncLocation);
})();
