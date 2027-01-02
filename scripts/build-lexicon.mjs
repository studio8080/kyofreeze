// Build from the same headwords and localized meanings used by the interactive cards.
import {readFileSync, writeFileSync, mkdirSync} from "node:fs";
import {strict as assert} from "node:assert";
import {fileURLToPath} from "node:url";
import {resolve,dirname} from "node:path";
const root = fileURLToPath(new URL("../",import.meta.url));
const read = file => readFileSync(resolve(root,file),"utf8");
const verify = process.argv.includes("--check");
function emit(file, content){
  const target = resolve(root,file);
  if(verify) return assert.equal(read(file).replace(/\r\n/g,"\n"),content,file);
  mkdirSync(dirname(target),{recursive:true});
  writeFileSync(target,content);
}
globalThis.window = {};
await import("../assets/data/languages.js");
await import("../assets/data/meanings.js");
await import("../assets/data/terms-data.js");
await import("../assets/travel-copy.js");
const {KYO_LABELS:labels,KYO_MEANINGS:glosses,KYOFREEZE_TERMS:terms,KYOFREEZE_TRAVEL_COPY:guides} = window;
const langs=Object.keys(labels);
const categories=[...new Set(terms.map(t=>t.c))];
const count=terms.length;
const descriptions = {
  ja:"京ことば{n}語の意味と読み方を一覧で紹介。おおきに、はんなり、ろおじ、辻子など、京都で聞くことばを分類別に探し、絵札で使い方を確認できます。",
  en:"Look up {n} Kyoto dialect (Kyoto-ben) words and expressions, from ōkini to rōji. Each entry pairs Japanese with a reading, an English meaning and an illustrated card.",
  ko:"오오키니부터 로오지까지 교토에서 듣는 말 {n}개의 발음과 한국어 뜻을 살펴보세요. 각 단어를 누르면 그림 카드가 열립니다.",
  "zh-Hans":"收录京都方言和日常表达共{n}条，附日语原文、读音和中文释义。点击词条即可打开图卡。",
  "zh-Hant":"收錄京都方言和日常用語共{n}則，附日文原文、讀音和中文釋義。點選詞條即可打開圖卡。",
  es:"Consulta {n} palabras y expresiones de Kioto con su pronunciación y significado en español. Abre una ficha ilustrada para cada término.",
  fr:"Découvrez {n} mots et expressions de Kyoto avec leur prononciation et leur sens en français. Chaque mot mène à une fiche illustrée.",
  de:"Entdecke {n} Wörter und Wendungen aus Kyoto mit Aussprache und deutscher Bedeutung. Jedes Wort führt zu einer Bildkarte.",
  it:"Scopri {n} parole ed espressioni di Kyoto con pronuncia e significato in italiano. Ogni voce apre una scheda illustrata.",
  "pt-BR":"Conheça {n} palavras e expressões de Quioto com pronúncia e significado em português. Toque em cada termo para ver o cartão ilustrado.",
  id:"Pelajari {n} kata dan ungkapan Kyoto dengan cara baca dan arti dalam bahasa Indonesia. Pilih kata untuk membuka kartu bergambar.",
  vi:"Tra cứu {n} từ và cách nói ở Kyoto, kèm cách đọc và nghĩa tiếng Việt. Chọn một từ để xem thẻ minh họa.",
  th:"ค้นหาคำและสำนวนเกียวโต {n} รายการ พร้อมคำอ่านและความหมายภาษาไทย เลือกคำเพื่อเปิดการ์ดภาพ",
  nl:"Bekijk {n} woorden en uitdrukkingen uit Kyoto met uitspraak en Nederlandse betekenis. Elk woord opent een kaart met een illustratie.",
  pl:"Poznaj słowa i zwroty z Kioto. Każde z {n} haseł zawiera wymowę, polskie znaczenie i odnośnik do ilustrowanej fiszki."
};
// 検索結果で何のページか分かるように、各言語で探される言い方（方言・語数・意味）を入れる。
const titles = {
  ja:"京ことば（京都弁）一覧｜{n}語の意味と読み方 | 京ふれーず",
  en:"Kyoto dialect dictionary: {n} Kyoto-ben words and meanings | Kyofreeze",
  ko:"교토 사투리(교토벤) 사전: {n}개 단어의 발음과 뜻 | Kyofreeze",
  "zh-Hans":"京都方言（京都腔）词典：{n}条读音与中文意思 | Kyofreeze",
  "zh-Hant":"京都方言（京都腔）辭典：{n}則讀音與中文意思 | Kyofreeze",
  es:"Dialecto de Kioto: diccionario de {n} palabras | Kyofreeze",
  fr:"Dialecte de Kyoto : dictionnaire de {n} mots | Kyofreeze",
  de:"Kyoto-Dialekt: Wörterbuch mit {n} Ausdrücken | Kyofreeze",
  it:"Dialetto di Kyoto: dizionario di {n} parole | Kyofreeze",
  "pt-BR":"Dialeto de Quioto: dicionário com {n} palavras | Kyofreeze",
  nl:"Kyoto-dialect: woordenboek met {n} woorden | Kyofreeze",
  pl:"Dialekt Kioto: słownik {n} słów i zwrotów | Kyofreeze",
  id:"Dialek Kyoto: kamus {n} kata dan artinya | Kyofreeze",
  vi:"Phương ngữ Kyoto: từ điển {n} từ và nghĩa | Kyofreeze",
  th:"ภาษาถิ่นเกียวโต: พจนานุกรม {n} คำพร้อมความหมาย | Kyofreeze"
};
const ogLocales={ja:"ja_JP",en:"en_US",ko:"ko_KR","zh-Hans":"zh_CN","zh-Hant":"zh_TW",es:"es_ES",fr:"fr_FR",de:"de_DE",it:"it_IT","pt-BR":"pt_BR",nl:"nl_NL",pl:"pl_PL",id:"id_ID",vi:"vi_VN",th:"th_TH"};
// 旅行ガイドの10語と住所の読み方。ガイドの多言語表示は ?lang= だけで検索に載らないので、同じ文をここにも出す。
const phrases=[["おおきに","ōkini"],["おいでやす","oideyasu"],["おひや","ohiya"],["おばんざい","obanzai"],["おつれ","otsure"],
  ["なんぼ","nanbo"],["どんつき","dontsuki"],["ほな","hona"],["ろおじ","rōji"],["ぶぶ漬け","bubuzuke"]];
const guideSource=read("assets/travel-guide.js");
for(const [word,reading] of phrases)assert.ok(guideSource.includes('["'+word+'", "'+reading+'"]'),word);
const streets=read("assets/street-directions.js");
const addresses=new Function("return "+streets.slice(streets.indexOf("["),streets.indexOf("];")+1))();
assert.equal(addresses.length,4);
const updated="2027-01-02";
const domain="https://kyofreeze.kokokikaku.com";
const url=lang=>domain+"/lexicon/"+lang+"/";
assert.deepEqual(new Set(terms.map(t=>t.k)),new Set(Object.keys(glosses.terms)));
assert.deepEqual(new Set(langs),new Set(["ja",...glosses.languages]));
assert.deepEqual(new Set(langs),new Set(Object.keys(guides)));
assert.deepEqual(new Set(langs),new Set(Object.keys(titles)));
assert.deepEqual(new Set(langs),new Set(Object.keys(ogLocales)));
assert.equal(count,Object.keys(glosses.terms).length);
const esc=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const alternates=[...langs,"x-default"].map(tag=>
  '<link rel="alternate" hreflang="'+tag+'" href="'+url(tag==="x-default"?"ja":tag)+'">').join("\n");
for(const lang of langs){
  const l=labels[lang],g=guides[lang].guide;
  const index=glosses.languages.indexOf(lang);
  for(const key of Object.keys(labels.ja))assert.ok(l[key]?.trim(),lang+" "+key);
  const home="../../?lang="+lang;
  const meaning=term=>lang==="ja" ? (/誤解|想像がつかない|雰囲気語/.test(term.choku)?term.honne:term.choku) : glosses.terms[term.k][index];
  function entry(term){
    const {k,y}=term;
    const gloss=meaning(term);
    assert.ok(gloss?.trim(),lang+" "+k);
    assert.equal(glosses.terms[k].length,glosses.languages.length);
    assert.ok(!/[<>"]/u.test(gloss),k);
    return `<div><dt><a href="${home}&amp;term=${encodeURIComponent(k)}#dict" lang="ja">${esc(k)}</a> <small lang="ja-Latn">${esc(y)}</small></dt><dd>${esc(gloss)}</dd></div>`;
  }
  const sections=categories.map(c=>`<section id="${c}"><h2>${esc(l[c])}</h2><dl>\n${terms.filter(t=>t.c===c).map(entry).join("\n")}\n</dl></section>`).join("\n");
  const pair=([word,reading],text)=>{assert.ok(text?.trim(),lang+" "+word);return `<div><dt><b lang="ja">${esc(word)}</b> <small lang="ja-Latn">${esc(reading)}</small></dt><dd>${esc(text)}</dd></div>`};
  const addressTitle=lang==="en" ? "How to read Kyoto addresses" : guides[lang].quiz?.labels.title;
  const travel=lang==="ja" ? "" : `<section id="phrases"><h2>${esc(g.phrases)}</h2><p>${esc(g.phraseIntro)}</p><dl>\n${phrases.map((p,i)=>pair(p,guides[lang].phraseNotes[i])).join("\n")}\n</dl></section>\n`;
  const streetsGuide=lang==="ja" ? "" : `\n<section id="addresses"><h2>${esc(addressTitle)}</h2><dl>\n${addresses.map((a,i)=>pair([a.address,a.reading],lang==="en"?a.explanation.en:guides[lang].quiz.explanations[i])).join("\n")}\n</dl></section>`;
  const title=titles[lang].replace("{n}",count);
  const description=descriptions[lang].replace("{n}",count);
  const schema={"@context":"https://schema.org","@type":"DefinedTermSet",name:l.title,alternateName:["京ことば","京都弁","Kyoto-ben"],url:url(lang),inLanguage:lang,description,
    hasDefinedTerm:terms.map(t=>({"@type":"DefinedTerm",name:t.k,alternateName:t.y,description:meaning(t)})),
    publisher:{"@type":"Organization",name:"ここ企画",url:"https://kokokikaku.com/"}};
  const html=`<!doctype html>
<html lang="${lang}"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="max-image-preview:large">
<link rel="canonical" href="${url(lang)}">
${alternates}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${lang==="ja"?"京ふれーず":"Kyofreeze"}">
<meta property="og:locale" content="${ogLocales[lang]}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url(lang)}">
<meta property="og:image" content="${domain}/assets/share/kyoto-town.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="640">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png">
<link rel="stylesheet" href="../lexicon.css">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<","\\u003c")}</script>
<link rel="stylesheet" href="../../assets/page-locale.css">
<script defer src="../../assets/travel-copy.js"></script>
<script defer src="../../assets/data/languages.js"></script>
<script defer src="../../assets/page-locale.js" data-page="lexicon"></script>
</head>
<body id="top">
<header><a href="${home}"><img src="../../assets/icons/apple-touch-icon.png?v=2" width="40" height="40" alt=""> <span lang="ja">京ふれーず</span></a>
<a href="../../guide/?lang=${lang}">${esc(g.guideNav)} ↗</a></header>
<main><div class="lead"><img src="../../assets/characters/kotoha-notebook-writing.webp" alt="" width="140" height="146">
<h1>${esc(l.title)}</h1>${lang==="ja"?"":'<p><span lang="ja-Latn">Kyoto-ben, Kyō-kotoba</span> <span lang="ja">京都弁・京ことば</span></p>'}<p>${esc(description)}</p>
<a href="${home}">${esc(l.cards)} · ${count} ↗</a></div>
<nav aria-label="${esc(l.list)}">${lang==="ja"?"":`<a href="#phrases">${esc(g.phrases)}</a>`}${categories.map(c=>`<a href="#${c}">${esc(l[c])}</a>`).join("")}${lang==="ja"?"":`<a href="#addresses">${esc(addressTitle)}</a>`}</nav>
${travel}${sections}${streetsGuide}
<nav aria-label="${esc(g.language)}">${langs.map(tag=>`<a href="../${tag}/" hreflang="${tag}" lang="${tag}"${tag===lang?' aria-current="page"':''}>${esc(guides[tag].name)}</a>`).join("")}</nav>
</main><footer><a href="#top">↑ ${esc(l.title)}</a><a href="https://kokokikaku.com/">© 2026 ここ企画</a></footer>
</body></html>
`;
  emit("lexicon/"+lang+"/index.html",html);
}
const sitemap=read("sitemap.xml").replace(/\r\n/g,"\n").replace(/  <url><loc>https:\/\/kyofreeze\.kokokikaku\.com\/lexicon\/[^\n]*\n/g,"");
emit("sitemap.xml",sitemap.replace("</urlset>",langs.map(tag=>"  <url><loc>"+url(tag)+"</loc>"+(tag==="ja"?"":"<lastmod>"+updated+"</lastmod>")+"</url>").join("\n")+"\n</urlset>"));
console.log(langs.length+" languages × "+count+" entries");
