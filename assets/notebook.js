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
  function validate(data) {
    const validList = (items,max) => Array.isArray(items) && items.length <= max &&
      new Set(items).size === items.length && items.every(k => words.has(k));
    if (!validList(data.saved,12) || !validList(data.review,8) ||
        !(data.best === null || (Number.isInteger(data.best) && data.best >= 0 && data.best <= 10)) ||
        !outfits.some(([id]) => id === data.pose) || (data.pose !== "pose" && data.best < 4)) {
      throw new Error("Invalid notebook");
    }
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
      ${location.origin === "https://studio8080.github.io" ? `
        <aside class="move-book">
          <strong>お引っ越しの前に</strong>
          <p>京ふれーずは新しいアドレスに移ります。保存札、復習札、検定の最高点、着せ替えを、今のうちにファイルに残せます。元の記録もこのブラウザに残ります。</p>
          <button type="button" id="move-save">ことは帖をファイルに保存</button>
        </aside>` : ""}
      <div class="journal-shelves">
        <section><h3>保存札 <small>${saved.length} / 12</small></h3><div id="saved-slips"></div></section>
        <section><h3 id="review-title" tabindex="-1">復習札 <small>${review.length} / 8</small></h3><div id="review-slips"></div></section>
      </div>
      <section class="wardrobe">
        <h3>ことはの着せ替え</h3>
        <p>${best === null ? "はんなり検定に挑戦してみましょ。" : `検定の最高点　${best} / 10問　Lv.${level}　${title}`}
        ${level < 2 ? "4問正解で羽織を選べます。" : ""}</p>
        <div class="outfits"></div>
      </section>
      <details class="transfer">
        <summary>ことは帖のバックアップ・引き継ぎ</summary>
        <p>保存札、復習札、検定の最高点、着せ替えをファイルに保存できます。別のブラウザでは、そのファイルを選んで読み込んでください。読み込むと今の記録を置き換えます。</p>
        <button type="button" id="export-book">ファイルに保存</button>
        <button type="button" id="import-book">読み込むファイルを選ぶ</button>
        <input type="file" hidden id="book-file" accept=".json,application/json">
        <p role="status" id="transfer-result"></p>
      </details>
      <p class="local-note">記録はこのブラウザだけに保存されます。アプリ版とは同期されません。</p>`;
    book.querySelector("#daily").onclick = () => open(word.k);
    const info = book.querySelector("#transfer-result");
    const picker = book.querySelector("#book-file");
    const report = message => { info.textContent = message; };
    book.querySelector("#export-book").onclick = () => {
      try {
        const snapshot = load();
        validate(snapshot);
        const blob = new Blob([JSON.stringify({format:key, data:snapshot})], {type:"application/json"});
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "kyofreeze-" + Date.now() + ".json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
        report("ダウンロード先にファイルがあることをご確認ください。");
      } catch { report("書き出せませんでした。記録とブラウザの設定をご確認ください。"); }
    };
    book.querySelector("#import-book").onclick = () => picker.click();
    const save = book.querySelector("#move-save");
    if (save) save.onclick = () => {
      book.querySelector(".transfer").open = true;
      book.querySelector("#export-book").click();
      info.scrollIntoView({block:"center"});
    };
    picker.onchange = async () => {
      const file = picker.files[0];
      picker.value = "";
      if (!file) return;
      let data;
      try {
        if (file.size > 65536) throw new Error();
        const payload = JSON.parse(await file.text());
        if (payload.format !== key) throw new Error();
        validate(payload.data);
        data = payload.data;
      } catch { report("このファイルは読み込めません。Web版のことは帖から保存したファイルを選んでください。"); return; }
      if (!picker.isConnected || book.classList.contains("is-hidden")) return;
      if (!confirm(`保存札${data.saved.length}枚、復習札${data.review.length}枚、最高点${data.best ?? "未記録"}。今のことは帖をこの内容に置き換えますか？`)) {
        report("読み込みを取り消しました。");
        return;
      }
      // A confirmed, validated backup replaces the notebook even when the old record cannot be read.
      try {
        const {saved, review, best, pose} = data;
        localStorage.setItem(key, JSON.stringify({saved, review, best, pose}));
      } catch {
        report(warning);
        return;
      }
      refresh();
      show(true);
      const transfer = book.querySelector(".transfer");
      transfer.open = true;
      transfer.querySelector("#transfer-result").textContent = "ことは帖を読み込みました。";
      transfer.scrollIntoView({block:"nearest",behavior:"instant"});
      transfer.querySelector("#import-book").focus({preventScroll:true});
    };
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
            if (!update(data => { data.review = data.review.filter(k => k !== term); })) {
              show(true);
              const nextIndex = Math.min(i, state.review.length - 1);
              const nextFocus = nextIndex >= 0 ? book.querySelector("#review-" + nextIndex) : book.querySelector("#review-title");
              nextFocus?.focus();
            }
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
