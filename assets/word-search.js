// Shared by the dictionary and the travel guide. Keep original headwords for saved cards.
(function () {
  const readings = {
    "上がる":"あがる", "下る":"さがる", "東入る":"ひがしいる", "西入る":"にしいる",
    "丸竹夷":"まるたけえびす", "寺御幸":"てらごこ", "裏寺":"うらてら", "木屋町":"きやまち",
    "先斗町":"ぽんとちょう/ぽんとちょ", "ろおじ":"ろじ/ろうじ/ろーじ/路地",
    "辻子":"ずし/づし/図子", "炊いたん":"たいたん", "ばったり床几":"ばったりしょうぎ",
    "おしょらいさん":"お精霊さん", "おおきに":"おーきに", "始末":"しまつ",
    "元気なお子さんやねぇ":"げんきなおこさんやねぇ", "ええ時計してはりますなぁ":"ええとけいしてはりますなぁ",
    "ぶぶ漬けでもどうどす":"ぶぶづけでもどうどす/ぶぶずけ", "よう勉強してはりますなぁ":"ようべんきょうしてはりますなぁ",
    "元気でよろしいなあ":"げんきでよろしいなあ", "お若く見えますなぁ":"おわかくみえますなぁ",
    "センスええなあ、派手で":"せんすええなあはでで", "賢いお子さんやこと":"かしこいおこさんやこと",
    "よう来てくれはったなあ、こんな遠いとこまで":"ようきてくれはったなあこんなとおいとこまで",
    "声、よう通らはるなあ":"こえようとおらはるなあ", "まめに動かはるなあ":"まめにうごかはるなあ",
    "よう言わんわ":"よういわんわ", "考えときます":"かんがえときます", "堪忍しとくれやす":"かんにんしとくれやす",
    "よそ者":"よそもの", "ぶぶ漬けでもどうどすか":"ぶぶづけでもどうどすか/ぶぶずけ",
    "面白い人どすな":"おもしろいひとどすな", "元気な子やねえ":"げんきなこやねえ",
    "好きにしゃはったらよろしいやん":"すきにしゃはったらよろしいやん", "考えとくわ":"かんがえとくわ",
    "毒ぶぶ漬け":"どくぶぶづけ", "大文字焼き":"だいもんじやき", "五山送り火":"ござんおくりび",
    "ここらへん、昔は海やってんけどな":"ここらへんむかしはうみやってんけどな",
    "そうだ 京都、行こう。":"そうだきょうといこう", "一乗寺でラーメン食べて百万遍で飲も":"いちじょうじでらーめんたべてひゃくまんべんでのも",
    "百万遍交差点xy軸":"ひゃくまんべんこうさてんxyじく", "西院・大宮でせんべろ":"さいいんおおみやでせんべろ",
    "バルで服買って藤井大丸で寄る":"ばるでふくかってふじいだいまるでよる",
    "精華の学生みたいなセンス":"せいかのがくせいみたいなせんす", "洛中やから…":"らくちゅうやから",
    "ルネで昼飯":"るねでひるめし", "鴨川等間隔の法則":"かもがわとうかんかくのほうそく",
    "カルネ買っといて":"かるねかっといて", "フレスコで買い物":"ふれすこでかいもの",
    "天一こってり":"てんいちこってり", "王将1号店行こ":"おうしょういちごうてんいこ",
    "ふたばの豆餅もろた":"ふたばのまめもちもろた", "206系統は絶対混む":"206けいとうはぜったいこむ",
    "四つ葉のタクシー":"よつばのたくしー", "四条通が渋滞で進まへん":"しじょうどおりがじゅうたいですすまへん",
    "地下鉄が高い":"ちかてつがたかい", "錦市場はもうインバウンドの場所やな":"にしきいちばはもういんばうんどのばしょやな",
    "実家は佐々木酒造やねん":"じっかはささきしゅぞうやねん", "太秦のロケに遭遇する":"うずまさのろけにそうぐうする"
  };
  function normalize(text) {
    return text.normalize("NFKC").trim().toLowerCase()
      .replace(/[ァ-ヶ]/g, k => String.fromCharCode(k.charCodeAt(0) - 96))
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC");
  }
  // Allow variant spelling of long vowels only for lookups in romanized readings.
  const compact = s => s.replace(/[\s'’‐‑–-]/g, "");
  const roman = s => compact(s).replace(/o[ou]/g, "o").replace(/uu/g, "u");
  function index(word, reading, details) {
    const title = normalize(word);
    const names = [title, ...reading.split("/"), ...(readings[word] || "").split("/")].map(normalize).filter(Boolean);
    const keys = names.map(compact);
    const latin = keys.filter(s => /^[a-z0-9]+$/.test(s)).map(roman);
    const body = details.filter(Boolean).map(s => normalize(s.replace(/<[^>]+>/g, "")));
    return {title, keys, latin, body};
  }
  function search(items, query, getIndex) {
    const q = normalize(query);
    if (!q) return items.slice();
    const key = compact(q);
    const romaji = /^[a-z0-9]+$/.test(key) ? roman(key) : "";
    const groups = [[], [], [], [], []];
    for (const item of items) {
      const {title, keys, latin, body} = getIndex(item);
      if (title === q) groups[0].push(item);
      else if (key && (keys.includes(key) || (romaji && latin.includes(romaji)))) groups[1].push(item);
      else if (key && (keys.some(s => s.startsWith(key)) || (romaji && latin.some(s => s.startsWith(romaji))))) groups[2].push(item);
      else if (key && (keys.some(s => s.includes(key)) || (romaji && latin.some(s => s.includes(romaji))))) groups[3].push(item);
      else if (body.some(s => s.includes(q))) groups[4].push(item);
    }
    return groups.flat();
  }
  if (typeof module !== "undefined" && module.exports) module.exports = {index, search};
  else window.KyoSearch = {index, search};
})();
