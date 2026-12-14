// Free edition. All saved keys are checked against the current dictionary.
function createNotebook(terms, open) {
  const book = document.getElementById("notebook");
  const status = document.getElementById("record-message");
  const key = "kyofreeze.web.notebook.v1";
  const words = new Set(terms.map(t => t.k));
  const outfits = [
    ["pose", "案内役ことは"], ["stroll", "町歩き羽織"], ["spring", "春の桜羽織"]
  ];
  const ranks = [
    [10, 5, "祇園の女将", "はんなり満点。女将はん級どす。"],
    [8, 4, "先斗町の常連", "ええ腕やわ。洛中の空気、よう知ってはる。"],
    [6, 3, "四条通すいすい", "合格どす。はんなり認定、あがりました。"],
    [4, 2, "町内会", "芽は出た。もう一回いってみよか。"],
    [0, 1, "おぶう一杯", "まだまだこれから。おぶう片手に再挑戦や。"]
  ];
  function rank(score) {
    const [,level,title,phrase] = ranks.find(([min]) => score >= min);
    return { level, title, phrase };
  }
  function load() {
    const data = JSON.parse(localStorage.getItem(key) ?? '{"saved":[],"review":[],"best":null,"pose":"pose"}');
    if (!Array.isArray(data.saved) || !Array.isArray(data.review) ||
        (data.best !== null && !(Number.isInteger(data.best) && data.best >= 0 && data.best <= 10))) {
      throw new Error("Unreadable notebook");
    }
    const known = items => [...new Set(items.filter(k => words.has(k)))];
    const pose = data.best >= 4 && outfits.some(([id]) => id === data.pose) ? data.pose : "pose";
    return {saved:known(data.saved),review:known(data.review),best:data.best,pose};
  }
  const warning = "記録を保存できません。ブラウザの保存設定や空き容量をご確認ください。";
  let state = {saved:[],review:[],best:null,pose:"pose"};
  function refresh() {
    try { state = load(); status.textContent = ""; }
    catch { status.textContent = "ことは帖を読み込めません。元の記録は上書きしません。"; }
    document.querySelectorAll(".hero-character, .quiz-kotoha img").forEach(img => {
      img.src = "assets/characters/kotoha-" + state.pose + ".webp";
    });
  }
  function update(change) {
    try {
      const current = load();
      const error = change(current);
      if (error) return error;
      localStorage.setItem(key, JSON.stringify(current));
      refresh();
      return "";
    } catch {
      status.textContent = warning;
      return warning;
    }
  }
  function bind(dialog, term) {
    const button = dialog.querySelector(".save-slip");
    function label() {
      const saved = state.saved.includes(term);
      button.textContent = saved ? "✓ 保存済み　札を外す" : "＋ ことは帖に保存";
      button.setAttribute("aria-pressed", String(saved));
      return saved;
    }
    let saved = label();
    button.onclick = () => {
      const error = update(data => {
        if (saved) data.saved = data.saved.filter(k => k !== term);
        else if (!data.saved.includes(term)) {
          if (data.saved.length >= 12) return "保存札は12枚までです。ことは帖から不要な札を外してください。";
          data.saved.unshift(term);
        }
      });
      saved = label();
      dialog.querySelector(".save-state").textContent = error || (saved ? "ことは帖に保存しました。" : "保存札から外しました。");
    };
  }
  function today() {
    const now = new Date();
    const stamp = [now.getFullYear(), now.getMonth()+1, now.getDate()].map(n => String(n).padStart(2,"0")).join("-");
    const seed = [...stamp].reduce((sum,c) => sum + c.charCodeAt(0), 0);
    return terms[(seed*17+11)%terms.length];
  }
  function show(visible) {
    book.classList.toggle("is-hidden", !visible);
    if (!visible) return;
    const focus = book.contains(document.activeElement) ? document.activeElement.id : "";
    const word = today();
    const {best, saved, review, pose} = state;
    const {level,title} = rank(best ?? 0);
    book.innerHTML = `
      <div class="journal-top">
        <div><h2>ことは帖</h2><p>今日のことば</p>
          <button id="daily" class="ink" type="button">${word.k} 〉</button>
          <small>${word.y}</small>
        </div>
        <img src="assets/characters/kotoha-notebook-writing.webp" alt="">
      </div>
      <div class="journal-shelves">
        <section><h3>保存札 <small>${saved.length} / 12</small></h3><div id="saved-slips"></div></section>
        <section><h3>復習札 <small>${review.length} / 8</small></h3><div id="review-slips"></div></section>
      </div>
      <section class="wardrobe">
        <h3>ことはの着せ替え</h3>
        <p>${best === null ? "はんなり検定に挑戦してみましょ。" : `検定の最高点　${best} / 10問　Lv.${level}　${title}`}
        ${level < 2 ? "4問正解で羽織を選べます。" : ""}</p>
        <div class="outfits"></div>
      </section>
      <p class="local-note">記録はこのブラウザだけに保存されます。アプリ版とは同期されません。</p>`;
    book.querySelector("#daily").onclick = () => open(word.k);
    function shelf(selector, items, empty, reviewMode) {
      const list = book.querySelector(selector);
      if (!items.length) list.textContent = empty;
      items.forEach((term,i) => {
        const row = document.createElement("div");
        const button = document.createElement("button");
        button.id = (reviewMode ? "review-" : "saved-") + i;
        button.className = "ink";
        button.textContent = term + " 〉";
        button.onclick = () => open(term);
        row.append(button);
        if (reviewMode) {
          const remove = document.createElement("button");
          remove.textContent = "覚えた";
          remove.setAttribute("aria-label",term+"を覚えた");
          remove.onclick = () => {
            if (!update(data => { data.review = data.review.filter(k => k !== term); })) show(true);
          };
          row.append(remove);
        }
        list.append(row);
      });
    }
    shelf("#saved-slips",saved,"辞典を開き「ことは帖に保存」を押すと、ここに札が並びます。",false);
    shelf("#review-slips",review,"検定で間違えた札を、新しい順に8枚まで残します。",true);
    outfits.forEach(([id,name],i) => {
      const b = document.createElement("button");
      b.id = "wear-"+id;
      b.disabled = i > 0 && level < 2;
      b.setAttribute("aria-pressed",String(id === pose));
      b.innerHTML = `<img src="assets/characters/kotoha-${id}.webp" alt="">${name}<small>${id === pose ? "着用中" : b.disabled ? "Lv.2から" : "着替える"}</small>`;
      b.onclick = () => { if (!update(data => { data.pose = id; })) show(true); };
      book.querySelector(".outfits").append(b);
    });
    if (focus) document.getElementById(focus)?.focus({preventScroll:true});
  }
  refresh();
  window.addEventListener("storage", e => {
    if (e.key !== null && e.key !== key) return;
    refresh();
    if (!book.classList.contains("is-hidden")) show(true);
  });
  return {bind, rank, show,
    miss(term) { update(data => { data.review = [term,...data.review.filter(k => k !== term)].slice(0,8); }); },
    finish(score) { update(data => { data.best = Math.max(data.best ?? 0, score); }); }
  };
}
