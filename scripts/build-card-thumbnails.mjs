// Run from the repository root after adding artwork. No external requests.
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const html = fs.readFileSync("index.html", "utf8");
const names = [...html.matchAll(/"assets\/illustrations\/([a-zA-Z0-9_-]+\.(?:png|webp))"/g)].map(m => m[1]);
assert.equal(new Set(names).size, JSON.parse(fs.readFileSync("assets/data/terms.json","utf8")).length);
const out = "assets/thumbs";
fs.mkdirSync(out, {recursive:true});
const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || "msedge"});
try {
  const page = await browser.newPage();
  await page.route("**/*",route=>route.abort());
  let raw = 0, bytes = 0;
  for (const name of names) {
    const source = fs.readFileSync(path.join("assets/illustrations", name));
    const thumb = await page.evaluate(async ({data, mime}) => {
      const image = new Image();
      image.src = "data:image/"+mime+";base64,"+data;
      await image.decode();
      if (image.width !== image.height) throw new Error("Expected square illustration");
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 336;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(image,0,0,336,336);
      return canvas.toDataURL("image/webp",0.87);
    }, {data:source.toString("base64"), mime:path.extname(name).slice(1)});
    assert.ok(thumb.startsWith("data:image/webp;"));
    const result = Buffer.from(thumb.split(",")[1],"base64");
    fs.writeFileSync(path.join(out, path.parse(name).name+".webp"),result);
    raw += source.length;
    bytes += result.length;
  }
  console.log({images:names.length, raw, bytes});
} finally {
  await browser.close();
}
