import http from "node:http";
import fs from "node:fs";
import { execSync } from "node:child_process";
import { chromium } from "playwright";

const FPS = 30;
const DURATION = 56.5;
const TOTAL = Math.ceil(FPS * DURATION);

const html = fs.readFileSync("index.html");
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
}).listen(4173);

fs.mkdirSync("frames", { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1080, height: 1920 },
  deviceScaleFactor: 1
});
await page.goto("http://127.0.0.1:4173", { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.addStyleTag({
  content: `
    body { padding: 0 !important; background: #000 !important; overflow: hidden !important; }
    .controls { display: none !important; }
    .shell, .frame-916 {
      max-width: 1080px !important;
      width: 1080px !important;
      height: 1920px !important;
      border-radius: 0 !important;
      box-shadow: none !important;
    }
    #stage { transform: scale(3) !important; }
  `
});

for (let i = 0; i <= TOTAL; i++) {
  const t = Math.min(DURATION, i / FPS);
  await page.evaluate((sec) => {
    window.seekVideo(sec);
    return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }, t);
  await page.screenshot({
    path: `frames/f_${String(i).padStart(5, "0")}.jpg`,
    type: "jpeg",
    quality: 95
  });
}

await browser.close();
server.close();

execSync(
  `ffmpeg -y -framerate ${FPS} -i frames/f_%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 17 -movflags +faststart video_final.mp4`,
  { stdio: "inherit" }
);
