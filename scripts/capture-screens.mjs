import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const out = path.resolve("artifacts");
fs.mkdirSync(out, { recursive: true });
const origin = (process.env.BASE_URL ?? "http://127.0.0.1:3000").replace(/\/$/, "");
const basePath = process.env.BASE_PATH ?? "/sodinfotech-ae-concepts";

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome-stable",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});

const shots = [
  { route: "/", name: "landing", scroll: 0.22 },
  { route: "/concept-1/", name: "c1-hero", scroll: 0 },
  { route: "/concept-1/", name: "c1-mid", scroll: 0.32 },
  { route: "/concept-2/", name: "c2-hero", scroll: 0 },
  { route: "/concept-2/", name: "c2-skyline", pin: ".c2-hero-pin", pinAt: 0.6 },
  { route: "/concept-2/", name: "c2-mid", scroll: 0.38 },
  { route: "/concept-2b/", name: "c2b-hero", scroll: 0 },
  { route: "/concept-2b/", name: "c2b-mid", scroll: 0.36 },
  { route: "/concept-2c/", name: "c2c-hero", scroll: 0 },
  { route: "/concept-2c/", name: "c2c-mid", scroll: 0.36 },
  { route: "/concept-3/", name: "c3-hero", scroll: 0 },
  { route: "/concept-3/", name: "c3-mid", scroll: 0.35 },
];

const viewports = [
  { id: "desktop", width: 1440, height: 900 },
  { id: "mobile", width: 390, height: 844 },
];

for (const vp of viewports) {
  const page = await browser.newPage();
  await page.setViewport({ ...vp, deviceScaleFactor: 1 });
  page.setDefaultNavigationTimeout(60000);

  for (const shot of shots) {
    const url = `${origin}${basePath}${shot.route}`;
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await new Promise((r) => setTimeout(r, 3500));
    if (shot.pin) {
      await page.evaluate(
        ({ sel, p }) => {
          const pin = document.querySelector(sel);
          if (!pin) return;
          const top = pin.getBoundingClientRect().top + window.scrollY;
          window.scrollTo(0, top + pin.offsetHeight * p);
        },
        { sel: shot.pin, p: shot.pinAt ?? 0.6 },
      );
      await new Promise((r) => setTimeout(r, 1400));
    } else if (shot.scroll > 0) {
      await page.evaluate((p) => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo(0, Math.max(0, max * p));
      }, shot.scroll);
      await new Promise((r) => setTimeout(r, 1200));
    }
    const file = path.join(out, `${shot.name}-${vp.id}.png`);
    await page.screenshot({ path: file, type: "png" });
    console.log("wrote", file);
  }
  await page.close();
}

await browser.close();
