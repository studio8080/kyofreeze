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
  const warning = () => japanese ? "記録を保存できません。ブラウザの保存設定や空き容量をご確認ください。" : L.error;
  let state = {saved:[],review:[],best:null,pose:"pose"};
  const destination = location.origin === "https://kyofreeze.kokokikaku.com";
  const legacy = "https://studio8080.github.io";
  let transferTab = null;
  if (destination) window.addEventListener("message", event => {
    if (!transferTab || event.source !== transferTab || event.origin !== legacy ||
        event.data?.format !== key || book.classList.contains("is-hidden")) return;
    const incoming = event.data.data;
    const result = book.querySelector("#move-result");
    result.closest("details").open = true;
    const confirmMove = book.querySelector("#move-confirm");
    confirmMove.hidden = true;
    let previous, merged;
    try {
      validate(incoming);
      previous = localStorage.getItem(key);
      const current = previous === null ? load() : JSON.parse(previous);
      validate(current);
      const combine = field => [...new Set([...current[field], ...incoming[field]])];
      merged = {
        saved:combine("saved"), review:combine("review"),
        best:current.best === null ? incoming.best : Math.max(current.best, incoming.best ?? 0),
        pose:current.pose === "pose" ? incoming.pose : current.pose
      };
      if (merged.saved.length > 12 || merged.review.length > 8) {
        result.textContent = japanese?"合わせると保存札12枚または復習札8枚を超えます。記録は変更していません。両方をファイルに保存してから、不要な札を整理してください。":L.error+" "+L.saved+" ≤ 12 · "+L.review+" ≤ 8";
        return;
      }
      validate(merged);
    } catch {
      result.textContent = japanese?"記録を確認できません。元の記録は変更していません。ファイルでの引き継ぎもご利用ください。":L.error;
      return;
    }
    result.textContent = `今の記録と合わせて保存札${merged.saved.length}枚、復習札${merged.review.length}枚、最高点${merged.best ?? "未記録"}、着せ替えは「${outfits.find(([id])=>id===merged.pose)[1]}」になります。`;
    if(!japanese) result.textContent = [L.saved+" "+merged.saved.length,L.review+" "+merged.review.length,L.best+" "+(merged.best??"—"),L.outfits+" "+(outfits.findIndex(([id])=>id===merged.pose)+1)].join(" · ");
    confirmMove.hidden = false;
    confirmMove.focus();
    confirmMove.onclick = () => {
      confirmMove.hidden = true;
      try {
        if (localStorage.getItem(key) !== previous) {
          result.textContent = japanese?"確認中に記録が変わりました。旧サイトからもう一度送ってください。":L.error+" "+L.retry;
          return;
        }
        localStorage.setItem(key, JSON.stringify(merged));
      } catch { result.textContent = warning(); return; }
      transferTab = null;
      refresh();
      show(true);
      const done = book.querySelector("#move-result");
      done.closest("details").open = true;
      done.textContent = japanese ? "引き継ぎました。旧サイトにも元の記録が残っています。" : "✓ "+L.saved;
      done.focus();
    };
  });
  function refresh() {
    try { state = load(); status.textContent = ""; }
    catch { status.textContent = japanese?"ことは帖を読み込めません。元の記録は上書きしません。":L.error; }
    const hero = document.querySelector(".hero-character");
    const host = document.querySelector(".quiz-kotoha img");
    hero.src = "assets/characters/kotoha-" + state.pose + ".webp";
    host.src = "assets/characters/kotoha-" + (state.pose === "pose" ? "cheer" : state.pose) + ".webp";
    document.dispatchEvent(new Event("notebook-refresh"));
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
      status.textContent = warning();
      return warning();
    }
  }
  function bind(dialog, term) {
    const button = dialog.querySelector(".save-slip");
    function label() {
      const saved = state.saved.includes(term);
      button.textContent = saved ? (japanese ? "✓ 保存済み　札を外す" : "✓ "+L.saved+" · "+L.remove) : "＋ "+L.save;
      button.setAttribute("aria-pressed", String(saved));
      return saved;
    }
    let saved = label();
    button.onclick = () => {
      const error = update(data => {
        if (saved) data.saved = data.saved.filter(k => k !== term);
        else if (!data.saved.includes(term)) {
          if (data.saved.length >= 12) return japanese?"保存札は12枚までです。ことは帖から不要な札を外してください。":L.saved+" 12 / 12";
          data.saved.unshift(term);
        }
      });
      saved = label();
      dialog.querySelector(".save-state").textContent = error || (japanese ? (saved ? "ことは帖に保存しました。" : "保存札から外しました。") : (saved ? "✓ "+L.saved : L.remove+" ✓"));
    };
  }
  function today() {
    const now = new Date();
    const stamp = [now.getFullYear(), now.getMonth()+1, now.getDate()].map(n => String(n).padStart(2,"0")).join("-");
    const seed = [...stamp].reduce((sum,c) => sum + c.charCodeAt(0), 0);
    return terms[(seed*17+11)%terms.length];
  }
  function show(visible) {
    transferTab = null;
    book.classList.toggle("is-hidden", !visible);
    if (!visible) return;
    const focus = book.contains(document.activeElement) ? document.activeElement.id : "";
    const word = today();
    const {best, saved, review, pose} = state;
    const {level,title} = rank(best ?? 0);
    book.innerHTML = `
      <div class="journal-top">
        <div><h2>${L.book}</h2><p>${L.today}</p>
          <button id="daily" class="ink" type="button">${word.k} 〉</button>
          <small>${word.y}${japanese?"":" · "+meaning(word.k)}</small>
        </div>
        <img src="assets/characters/kotoha-notebook-writing.webp" alt="">
      </div>
      ${location.origin === "https://studio8080.github.io" ? `
        <aside class="move-book">
          <strong>お引っ越しの前に</strong>
          <p>京ふれーずは新しいアドレスに移ります。保存札、復習札、検定の最高点、着せ替えを、今のうちにファイルに残せます。元の記録もこのブラウザに残ります。</p>
          <button type="button" id="move-save">ことは帖をファイルに保存</button>
        </aside>` : ""}
      ${destination ? `
        <details class="move-book">
          <summary>旧サイトからことは帖を引き継ぐ</summary>
          <p>以前と同じブラウザで、別タブの「新しい京ふれーずへ送る」を押してください。ここに戻って内容を確認すると、今の記録とまとめられます。</p>
          <button type="button" id="move-open">旧サイトの記録を開く ↗</button>
          <p tabindex="-1" role="status" id="move-result"></p>
          <button type="button" id="move-confirm" hidden>この内容で引き継ぐ</button>
          <p>別の端末からは、下の「バックアップ・引き継ぎ」で保存したファイルを読み込めます。</p>
        </details>` : ""}
      <div class="journal-shelves">
        <section><h3>${L.saved} <small>${saved.length} / 12</small></h3><div id="saved-slips"></div></section>
        <section><h3 id="review-title" tabindex="-1">${L.review} <small>${review.length} / 8</small></h3><div id="review-slips"></div></section>
      </div>
      <section class="wardrobe">
        <h3>${L.outfits}</h3>
        <p>${best === null ? "はんなり検定に挑戦してみましょ。" : `検定の最高点　${best} / 10問　Lv.${level}　${title}`}
        ${level < 2 ? "4問正解で羽織を選べます。" : ""}</p>
        <div class="outfits"></div>
      </section>
      <details class="transfer">
        <summary>ことは帖のバックアップ・引き継ぎ</summary>
        <p>保存札、復習札、検定の最高点、着せ替えをファイルに保存できます。別のブラウザでは、そのファイルを選んで読み込んでください。読み込むと今の記録を置き換えます。</p>
        <button type="button" id="export-book">${L.export}</button>
        <button type="button" id="import-book">${L.import}</button>
        <input type="file" hidden id="book-file" accept=".json,application/json">
        <p role="status" id="transfer-result"></p>
      </details>
      <p class="local-note">${L.localOnly}</p>`;
    const migration = book.querySelector("details.move-book");
    if (migration) book.querySelector(".transfer").before(migration);
    if(!japanese){
      const put=(selector,value)=>{const el=book.querySelector(selector);if(el)el.textContent=value;};
      put(".wardrobe p",L.best+" "+(best??"—")+" / 10 · Lv."+level+" "+(level<2?L.unlock:""));
      put(".transfer summary",L.backup);
      put(".transfer p",pageText().backup);
      put(".move-book summary",L.move);
      put(".move-book strong",L.backup);
      put("#move-save",L.export);
      put(".move-book p",destination ? pageText().transfer : pageText().backup);
      put(".move-book p:last-child",L.backup+" → "+L.import);
      put("#move-open",L.move+" ↗");
      put("#move-confirm",L.merge);
    }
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
        report(japanese?"ダウンロード先にファイルがあることをご確認ください。":"↓ "+link.download);
      } catch { report(japanese?"書き出せませんでした。記録とブラウザの設定をご確認ください。":L.error); }
    };
    book.querySelector("#import-book").onclick = () => picker.click();
    const move = book.querySelector("#move-open");
    if (move) move.onclick = () => {
      const url = legacy + "/kyofreeze-transfer/";
      book.querySelector("#move-confirm").hidden = true;
      if (!transferTab || transferTab.closed) transferTab = window.open(url, "_blank");
      if (transferTab) transferTab.focus();
      else {
        const link = document.createElement("a");
        link.href = url;
        link.textContent = japanese?"別タブを開けない場合は、旧サイトでファイルに保存":L.move+" → "+L.export;
        book.querySelector("#move-result").replaceChildren(link);
      }
    };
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
      } catch { report(japanese?"このファイルは読み込めません。Web版のことは帖から保存したファイルを選んでください。":L.error); return; }
      if (!picker.isConnected || book.classList.contains("is-hidden")) return;
      if (!confirm(japanese ? `保存札${data.saved.length}枚、復習札${data.review.length}枚、最高点${data.best ?? "未記録"}。今のことは帖をこの内容に置き換えますか？` : L.saved+" "+data.saved.length+" · "+L.review+" "+data.review.length+" · "+L.best+" "+(data.best??"—")+"\n"+L.replace)) {
        report(japanese?"読み込みを取り消しました。":L.import+" ✕");
        return;
      }
      // A confirmed, validated backup replaces the notebook even when the old record cannot be read.
      try {
        const {saved, review, best, pose} = data;
        localStorage.setItem(key, JSON.stringify({saved, review, best, pose}));
      } catch {
        report(warning());
        return;
      }
      refresh();
      show(true);
      const transfer = book.querySelector(".transfer");
      transfer.open = true;
      transfer.querySelector("#transfer-result").textContent = japanese?"ことは帖を読み込みました。":"✓ "+L.saved;
      transfer.scrollIntoView({block:"nearest",behavior:"instant"});
      transfer.querySelector("#import-book").focus({preventScroll:true});
    };
    function shelf(selector, items, empty, reviewMode) {
      const list = book.querySelector(selector);
      if (!items.length) {
        const link = document.createElement("button");
        link.type = "button";
        link.className = "start-shelf";
        link.textContent = (reviewMode ? L.quiz : L.dict) + " →";
        link.onclick = () => {
          const target = document.querySelector(reviewMode ? '[data-view="quiz"]' : '[data-view="dict"]');
          target?.click();
          document.querySelector(reviewMode ? ".quiz-question h3, .quiz-result" : "#q")?.focus({preventScroll:true});
        };
        list.append(empty,link);
      }
      items.forEach((term,i) => {
        const row = document.createElement("div");
        const button = document.createElement("button");
        button.id = (reviewMode ? "review-" : "saved-") + i;
        button.className = "ink";
        button.textContent = term + (japanese ? "" : " · "+meaning(term))+" 〉";
        const thumb = document.createElement("span");
        thumb.innerHTML = monHTML(terms.find(t => t.k === term), true);
        thumb.setAttribute("aria-hidden","true");
        button.prepend(thumb);
        button.onclick = () => open(term);
        row.append(button);
        if (reviewMode) {
          const remove = document.createElement("button");
          remove.textContent = L.learned;
          remove.setAttribute("aria-label",term+" · "+L.learned);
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
    shelf("#saved-slips",saved,japanese?"辞典を開き「ことは帖に保存」を押すと、ここに札が並びます。":L.dict+" → ＋ "+L.save,false);
    shelf("#review-slips",review,japanese?"検定で間違えた札を、新しい順に8枚まで残します。":L.quiz+" → "+L.review,true);
    outfits.forEach(([id,name],i) => {
      const b = document.createElement("button");
      b.id = "wear-"+id;
      b.disabled = i > 0 && level < 2;
      b.setAttribute("aria-pressed",String(id === pose));
      b.innerHTML = `<img src="assets/characters/kotoha-${id}.webp" alt="">${name}<small>${id === pose ? "着用中" : b.disabled ? "Lv.2から" : "着替える"}</small>`;
      b.onclick = () => { if (!update(data => { data.pose = id; })) show(true); };
      if(!japanese){
        b.childNodes[1].textContent=[pageText().guide,pageText().walk,pageText().sakura][i];
        b.querySelector("small").textContent=id===pose?"✓ "+pageText().selected:b.disabled?"Lv.2":pageText().wear;
      }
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
  return {bind, rank, show, isSaved: term => state.saved.includes(term),
    miss(term) { update(data => { data.review = [term,...data.review.filter(k => k !== term)].slice(0,8); }); },
    finish(score) { update(data => { data.best = Math.max(data.best ?? 0, score); }); }
  };
}
