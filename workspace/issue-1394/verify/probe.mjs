import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome", args: ["--no-sandbox"] });
const page = await browser.newPage();
await page.setContent(`<body style="font-family:sans-serif"><span>テスト</span></body>`);
const out = await page.evaluate(() => {
  const c = document.createElement("canvas").getContext("2d");
  const probe = (font) => {
    c.font = font;
    return {
      font,
      cjk: c.measureText("あ").width,
      notdef: c.measureText("\uE000").width,
      latin: c.measureText("A").width,
    };
  };
  return { sans: probe("40px sans-serif"), noto: probe('40px "Noto Sans JP", sans-serif') };
});
console.log(JSON.stringify(out, null, 2));
await browser.close();
