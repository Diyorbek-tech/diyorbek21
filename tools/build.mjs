/*
  Matn yoki ma'lumot o'zgarganda ishga tushiring: node tools/build.mjs
  1) index.html ichiga o'zbekcha matnlarni yozadi (qidiruv tizimlari uchun)
  2) profile.js dagi siteUrl bo'lsa, canonical va Open Graph manzillarini qo'yadi
  3) CV ning uchta PDF faylini Chrome yoki Edge yordamida yaratadi
*/
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import vm from "node:vm";

const root = fileURLToPath(new URL("..", import.meta.url));
const read = (path) => readFileSync(join(root, path), "utf8");

const context = vm.createContext({});
context.window = context;
for (const file of ["js/data/profile.js", "js/i18n/uz.js", "js/i18n/en.js", "js/i18n/ru.js"]) vm.runInContext(read(file), context);
const { i18n, profile } = context.DX;

const keys = Object.keys(i18n.uz);
for (const lang of ["en", "ru"]) {
  const other = Object.keys(i18n[lang]);
  const diff = [...keys.filter((k) => !other.includes(k)), ...other.filter((k) => !keys.includes(k))];
  if (diff.length) throw new Error(`${lang}.js va uz.js kalitlari mos emas: ${diff.join(", ")}`);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const uz = (key) => {
  if (!(key in i18n.uz)) throw new Error(`uz.js da kalit yo'q: ${key}`);
  return esc(i18n.uz[key]);
};
const site = profile.siteUrl && profile.siteUrl.replace(/\/?$/, "/");
const html = read("index.html")
  .replace(/(<(\w+)[^>]*\sdata-i18n="([^"]+)"[^>]*>)[^<]*(<\/\2>)/g, (_, open, tag, key, close) => open + uz(key) + close)
  .replace(/content="[^"]*" data-i18n-attr="content:([^"]+)"/g, (_, key) => `content="${uz(key)}" data-i18n-attr="content:${key}"`)
  .replace(/(<meta property="og:image" content=")[^"]*/, `$1${site}assets/img/og.png`)
  .replace(/(<!-- build:site-url -->)[\s\S]*?(<!-- \/build:site-url -->)/, (_, a, b) =>
    a + (site ? `<link rel="canonical" href="${esc(site)}"><meta property="og:url" content="${esc(site)}">` : "") + b);
writeFileSync(join(root, "index.html"), html);
console.log("index.html yangilandi");

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((path) => path && existsSync(path));
if (!browser) throw new Error("Chrome yoki Edge topilmadi. CHROME_PATH ni ko'rsating.");

await Promise.all(["uz", "en", "ru"].map(async (lang) => {
  const temp = mkdtempSync(join(tmpdir(), "dx-cv-"));
  try {
    await promisify(execFile)(browser, [
      "--headless=new", "--disable-gpu", "--no-pdf-header-footer", `--user-data-dir=${temp}`,
      `--print-to-pdf=${join(root, `assets/cv/Diyorbek-Xasanboyev-CV-${lang}.pdf`)}`,
      `${pathToFileURL(join(root, "cv.html"))}?lang=${lang}`,
    ], { timeout: 40000 });
    console.log(`CV tayyor: ${lang}`);
  } finally {
    rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}));
