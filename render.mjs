import http from "node:http";
import fs from "node:fs";
import { execSync } from "node:child_process";
import { chromium } from "playwright";

const FPS = 30, DURATION = 56.5, TOTAL = Math.ceil(FPS * DURATION);
const mime = { ".html": "text/html; charset=utf-8", ".js": "application/javascript; charset=utf-8" };

const server = http.createServer((req, res) => {
  const path = (req.url || "/").split("?")[0];
  const file = path === "/" ? "index.html" : path.slice(1);
  if (!fs.existsSync(file)) { res.writeHead(404); res.end("Not found"); return; }
  const ext = file.slice(file.lastIndexOf("."));
  res.writeHead(200, { "Content-Type": mime[ext] || "application/octet-stream" });
  res.end(fs.readFileSync(file));
}).listen(4173);

fs.mkdirSync("frames", { recursive: true });
const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-setuid-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto("http://127.0.0.1:4173", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({
  content: `
    body { padding:0 !important; background:#000 !important; overflow:hidden !important; }
    .controls { display:none !important; }
    .shell, .frame-916 { max-width:1080px !important; width:1080px !important; height:1920px !important; border-radius:0 !important; box-shadow:none !important; }
    #stage { transform:scale(3) !important; }
  `
});

for (let i = 0; i <= TOTAL; i++) {
  const t = Math.min(DURATION, i / FPS);
  await page.evaluate((sec) => {
    window.seekVideo(sec);
    return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }, t);
  await page.screenshot({ path: `frames/f_${String(i).padStart(5, "0")}.jpg`, type: "jpeg", quality: 95 });
}

await browser.close();
server.close();

execSync(
  `ffmpeg -y -framerate ${FPS} -i frames/f_%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 17 -movflags +faststart video_final.mp4`,
  { stdio: "inherit" }
);
