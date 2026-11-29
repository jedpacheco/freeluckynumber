import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import {
  applyFetch,
  emptySnapshot,
  normalizeMegaRow,
  normalizePowerballRow,
  normalizeRows,
  parseYoutubeFeed,
  pickOfficialEmbeds
} from "../scripts/results-lib.mjs";
import { communitySpotlights, spotlightRel, safeHttpUrl } from "../src/data/communitySpotlights.js";
import { drawSchedule } from "../src/data/lotteryWatch.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function runFetch(env) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, ["scripts/fetch-results.mjs"], { cwd: root, env });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk) => { stdout += chunk; });
    child.stderr.on("data", (chunk) => { stderr += chunk; });
    child.on("close", (status) => resolve({ status, stdout, stderr }));
  });
}

test("draw rows keep the dataset split and ignore a bad row", () => {
  const powerball = normalizeRows([
    {
      draw_date: "2026-11-25T00:00:00.000",
      winning_numbers: "23 43 57 58 68 12",
      multiplier: "3",
      double_play_winning_numbers: "22 23 54 65 68 23"
    },
    { draw_date: "not-a-date", winning_numbers: "01 02 03 04 05 06" },
    {
      draw_date: "2026-11-23T00:00:00.000",
      winning_numbers: "07 09 27 40 58 19",
      multiplier: "02"
    }
  ], normalizePowerballRow);
  assert.equal(powerball.length, 2);
  assert.equal(powerball[0].drawDate, "2026-11-25");
  assert.deepEqual(powerball[0].numbers, ["23", "43", "57", "58", "68"]);
  assert.equal(powerball[0].bonus, "12");
  assert.equal(powerball[0].multiplier, "3");
  assert.equal(powerball[0].extraBonus, "23");
  assert.equal(powerball[1].multiplier, "2");
  assert.equal(powerball[1].extraRaw, null);

  const mega = normalizeMegaRow({
    draw_date: "2026-11-27T00:00:00.000",
    winning_numbers: "08 16 18 33 48",
    mega_ball: "19"
  });
  assert.deepEqual(mega.numbers, ["08", "16", "18", "33", "48"]);
  assert.equal(mega.bonus, "19");
  assert.equal(mega.multiplier, null);
});

test("embed picker prefers drawings and skips a cash pop pile", () => {
  const xml = `
    <feed>
      <entry><yt:videoId>cashpop01</yt:videoId><title>Cash Pop Evening 11-28-26</title><published>2026-11-28T23:48:29+00:00</published></entry>
      <entry><yt:videoId>mega00001</yt:videoId><title>Mega Millions Drawing 11-27-2026</title><published>2026-11-28T04:53:22+00:00</published></entry>
      <entry><yt:videoId>jtp000001</yt:videoId><title>Jackpot Triple Play and Fantasy 5 11-27-2026</title><published>2026-11-28T04:20:18+00:00</published></entry>
      <entry><yt:videoId>power0001</yt:videoId><title>Powerball Drawing 11-25-2026</title><published>2026-11-26T04:00:00+00:00</published></entry>
    </feed>`;
  const picked = pickOfficialEmbeds(parseYoutubeFeed(xml));
  assert.deepEqual(picked.map((video) => video.id), ["power0001", "mega00001", "jtp000001"]);
});

test("a failed section does not replace saved draws", () => {
  const previous = emptySnapshot();
  previous.powerball = { fetchedAt: "2026-11-01T00:00:00.000Z", since: "2026-05-01", draws: [{ drawDate: "2026-11-01" }] };
  const { next, changed } = applyFetch(previous, {
    fetchedAt: "2026-11-29T00:00:00.000Z",
    since: "2026-05-29",
    powerball: { ok: false, draws: [] },
    megaMillions: { ok: true, draws: [{ drawDate: "2026-11-27" }] },
    embeds: { ok: false, videos: [] }
  });
  assert.equal(changed, true);
  assert.equal(next.powerball.draws[0].drawDate, "2026-11-01");
  assert.equal(next.megaMillions.draws[0].drawDate, "2026-11-27");
  assert.deepEqual(next.embeds.videos, []);
});

test("community listings start empty and sponsored links are marked", () => {
  assert.deepEqual(communitySpotlights, []);
  assert.equal(spotlightRel({ sponsored: false }), "nofollow noopener");
  assert.equal(spotlightRel({ sponsored: true }), "sponsored noopener");
  assert.equal(safeHttpUrl("javascript:alert(1)"), null);
  assert.equal(drawSchedule.some((item) => /cash\s*4\s*life/i.test(item.game)), false);
});

test("the fetch script keeps the last good file when the network fails", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lv-results-"));
  const out = path.join(dir, "drawResults.json");
  const saved = {
    ...emptySnapshot(),
    powerball: { fetchedAt: "2026-11-01T00:00:00.000Z", since: "2026-05-01", draws: [{ drawDate: "2026-11-01", rawNumbers: "1 2 3 4 5 6" }] },
    megaMillions: { fetchedAt: "2026-11-01T00:00:00.000Z", since: "2026-05-01", draws: [{ drawDate: "2026-11-01", rawNumbers: "1 2 3 4 5" }] }
  };
  fs.writeFileSync(out, JSON.stringify(saved));
  const result = spawnSync(process.execPath, ["scripts/fetch-results.mjs"], {
    cwd: root,
    env: {
      ...process.env,
      RESULTS_OUT: out,
      RESULTS_POWERBALL_URL: "http://127.0.0.1:9/powerball",
      RESULTS_MEGA_URL: "http://127.0.0.1:9/mega",
      RESULTS_EMBEDS_URL: "http://127.0.0.1:9/feed"
    },
    encoding: "utf8"
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const after = JSON.parse(fs.readFileSync(out, "utf8"));
  assert.equal(after.powerball.draws[0].drawDate, "2026-11-01");
  assert.equal(after.megaMillions.draws[0].rawNumbers, "1 2 3 4 5");
});

test("the fetch script writes a good payload and ignores an empty one", async () => {
  const server = http.createServer((req, res) => {
    if (req.url.startsWith("/empty")) {
      res.setHeader("content-type", "application/json");
      res.end("[]");
      return;
    }
    if (req.url.startsWith("/mega")) {
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify([{ draw_date: "2026-11-27T00:00:00.000", winning_numbers: "08 16 18 33 48", mega_ball: "19" }]));
      return;
    }
    if (req.url.startsWith("/powerball")) {
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify([{
        draw_date: "2026-11-25T00:00:00.000",
        winning_numbers: "23 43 57 58 68 12",
        multiplier: "3"
      }]));
      return;
    }
    res.setHeader("content-type", "application/atom+xml");
    res.end("<feed><entry><yt:videoId>mega00001</yt:videoId><title>Mega Millions Drawing 11-27-2026</title><published>2026-11-28T04:53:22+00:00</published></entry><entry><yt:videoId>power0001</yt:videoId><title>Powerball Drawing 11-25-2026</title><published>2026-11-26T04:00:00+00:00</published></entry></feed>");
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const port = server.address().port;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lv-results-"));
  const out = path.join(dir, "drawResults.json");
  const base = {
    ...process.env,
    RESULTS_OUT: out,
    RESULTS_NOW: "2026-11-29T12:00:00.000Z",
    RESULTS_EMBEDS_URL: `http://127.0.0.1:${port}/feed`
  };
  try {
    const good = await runFetch({
      ...base,
      RESULTS_POWERBALL_URL: `http://127.0.0.1:${port}/powerball`,
      RESULTS_MEGA_URL: `http://127.0.0.1:${port}/mega`
    });
    assert.equal(good.status, 0, good.stderr || good.stdout);
    const saved = JSON.parse(fs.readFileSync(out, "utf8"));
    assert.equal(saved.powerball.draws[0].bonus, "12");
    assert.equal(saved.megaMillions.draws[0].bonus, "19");
    assert.equal(saved.embeds.videos.length, 2);

    const empty = await runFetch({
      ...base,
      RESULTS_POWERBALL_URL: `http://127.0.0.1:${port}/empty`,
      RESULTS_MEGA_URL: `http://127.0.0.1:${port}/empty`,
      RESULTS_EMBEDS_URL: "http://127.0.0.1:9/feed"
    });
    assert.equal(empty.status, 0, empty.stderr || empty.stdout);
    const kept = JSON.parse(fs.readFileSync(out, "utf8"));
    assert.equal(kept.powerball.draws[0].bonus, "12");
    assert.equal(kept.embeds.videos.length, 2);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("rendered phase 1 pages ship the source notes and not a ticket button", async (t) => {
  const vite = await createServer({
    root,
    logLevel: "error",
    server: { middlewareMode: true },
    appType: "custom"
  });
  t.after(() => vite.close());
  const { render, getMeta } = await vite.ssrLoadModule("/src/entry-server.jsx");
  const paths = ["/watch", "/results", "/results/powerball", "/results/mega-millions", "/community"];
  const titles = paths.map((route) => getMeta(route).title);
  assert.equal(new Set(titles).size, paths.length);
  for (const route of paths) {
    const meta = getMeta(route);
    assert.equal(meta.canonical, route);
    assert.match(meta.description, /LuckyVibe|NY Open Data|lottery|AdSense|Florida|Powerball|Mega Millions|spotlight/i);
  }
  const { renderCards } = await vite.ssrLoadModule("/tests/helpers/renderSpotlight.jsx");
  const snapshot = JSON.parse(fs.readFileSync(path.join(root, "src/data/drawResults.json"), "utf8"));

  const watch = render("/watch");
  assert.match(watch, /not affiliated with the Florida Lottery/);
  assert.match(watch, /Missed a drawing\?/);
  assert.match(watch, /Mega Millions Drawing, November 27, 2026/);
  assert.match(watch, /https:\/\/www\.youtube\.com\/@floridalottery/);
  assert.match(watch, /https:\/\/floridalottery\.com\/games\/draw-games/);
  assert.match(watch, /https:\/\/www\.powerball\.com\/watch-drawing/);
  assert.match(watch, /https:\/\/www\.megamillions\.com\/Winning-Numbers\/Watch-Latest-Draw\.aspx/);
  assert.match(watch, /10:59 p\.m\. ET/);
  assert.match(watch, /11:00 p\.m\. ET/);
  assert.match(watch, /loading="lazy"/);
  assert.match(watch, /youtube\.com\/embed\//);
  assert.match(watch, /888-ADMIT-IT/);
  assert.match(watch, /floridalottery\.com\/play-responsibly/);
  assert.match(watch, /ended as a Florida draw game in February 2026/);
  assert.equal(watch.includes("this build"), false);
  assert.equal(watch.includes("lazy-loaded"), false);
  assert.equal(watch.includes("ad-box"), false);
  assert.equal(watch.includes("Buy tickets"), false);

  const hub = render("/results");
  assert.match(hub, /d6yy-54nr/);
  assert.match(hub, /5xaw-6ayf/);
  assert.match(hub, /official drawing records control/i);
  assert.match(hub, /https:\/\/floridalottery\.com\/games\/winning-numbers\/history/);
  assert.match(hub, /Jackpot Triple Play/);
  assert.match(hub, /Cash Pop/);
  assert.match(hub, /February 2026/);
  assert.equal(hub.includes("ad-box"), false);

  const powerball = render("/results/powerball");
  const mega = render("/results/mega-millions");
  const pbLatest = snapshot.powerball.draws[0];
  const mmLatest = snapshot.megaMillions.draws[0];
  assert.ok(pbLatest, "saved Powerball snapshot");
  assert.ok(mmLatest, "saved Mega Millions snapshot");
  assert.match(powerball, new RegExp(pbLatest.drawDate));
  assert.match(mega, new RegExp(mmLatest.drawDate));
  assert.match(powerball, /OPEN-NY terms of use/);
  assert.match(mega, /OPEN-NY terms of use/);
  assert.match(powerball, /data\.ny\.gov\/resource\/d6yy-54nr\.json/);
  assert.match(mega, /data\.ny\.gov\/resource\/5xaw-6ayf\.json/);
  assert.match(powerball, /Updated from NY Open Data/);
  assert.match(mega, /Older draws are on the source linked below/);
  assert.equal(powerball.includes("dataset row"), false);
  assert.equal(mega.includes("saved file"), false);
  assert.equal(powerball.includes("ad-box"), false);
  assert.equal(mega.includes(">Buy<"), false);
  assert.equal(/Buy now|Play now|buy tickets/i.test(powerball), false);
  assert.equal(/Buy now|Play now|buy tickets/i.test(mega), false);

  const community = render("/community");
  assert.match(community, /contactfreeluckynumber@gmail\.com/);
  assert.match(community, /I grant LuckyVibe Daily permission to display this name, description, URL, and logo/);
  assert.match(community, /type="checkbox"/);
  assert.match(community, /Nothing listed yet/);
  assert.match(community, /the card says Sponsored/);
  assert.equal(community.includes("nofollow"), false);
  assert.equal(community.includes("data file"), false);
  assert.equal(community.includes("no backend"), false);
  assert.equal(community.includes("ad-box"), false);
  assert.equal(community.includes("spotlight-card"), false);

  const sponsored = renderCards([{
    name: "North Star Books",
    description: "A neighborhood bookshop.",
    url: "https://example.com/north-star",
    sponsored: true
  }]);
  assert.match(sponsored, /rel="sponsored noopener"/);
  assert.match(sponsored, /Sponsored/);
  assert.match(sponsored, /spotlight-card sponsored/);
  const plain = renderCards([{
    name: "Harbor Choir",
    description: "A Tuesday night rehearsal.",
    url: "https://example.com/harbor",
    sponsored: false
  }]);
  assert.match(plain, /rel="nofollow noopener"/);
  assert.equal(plain.includes("sponsored-flag"), false);

  const sitemap = fs.readFileSync(path.join(root, "public/sitemap.xml"), "utf8");
  for (const route of ["/watch", "/results", "/results/powerball", "/results/mega-millions", "/community"]) {
    assert.match(sitemap, new RegExp(`<loc>https://freeluckynumber.com${route}</loc>`));
  }
});
