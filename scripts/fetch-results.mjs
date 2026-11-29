// Refresh src/data/drawResults.json from public NY Open Data and the official
// Florida Lottery YouTube feed. A failed request keeps the last good section
// and exits 0 so `npm run build` still prerenders.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DRAW_LIMIT, HISTORY_MONTHS, MEGA_SOURCE, POWERBALL_SOURCE, YOUTUBE_FEED_URL } from "../src/data/resultsSources.js";
import {
  applyFetch,
  emptySnapshot,
  normalizeMegaRow,
  normalizePowerballRow,
  normalizeRows,
  parseYoutubeFeed,
  pickOfficialEmbeds,
  windowStart
} from "./results-lib.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outPath = path.resolve(root, process.env.RESULTS_OUT || "src/data/drawResults.json");

function endpoint(base, select, since) {
  const params = new URLSearchParams({
    $select: select,
    $where: `draw_date >= '${since}T00:00:00.000'`,
    $order: "draw_date DESC",
    $limit: String(DRAW_LIMIT)
  });
  return `${base}?${params.toString()}`;
}

async function readBody(url) {
  const response = await fetch(url, {
    headers: {
      accept: "application/json, application/atom+xml, text/xml, */*",
      "user-agent": "LuckyVibeDaily/1.0 (https://freeluckynumber.com; public results refresh)"
    },
    signal: AbortSignal.timeout(20000),
    redirect: "follow"
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.text();
}

function readPrevious() {
  if (!fs.existsSync(outPath)) return { snapshot: emptySnapshot(), readable: false };
  try {
    const parsed = JSON.parse(fs.readFileSync(outPath, "utf8"));
    const readable = Boolean(parsed && typeof parsed === "object" && Array.isArray(parsed.powerball?.draws) && Array.isArray(parsed.megaMillions?.draws));
    if (!readable) {
      console.warn(`Saved results file is not usable. A failed fetch will not pretend it is.`);
      return { snapshot: emptySnapshot(), readable: false };
    }
    return { snapshot: parsed, readable: true };
  } catch (error) {
    console.warn(`Could not read ${outPath}: ${error.message}`);
    return { snapshot: emptySnapshot(), readable: false };
  }
}

async function loadDraws(label, url, normalizeRow) {
  try {
    const payload = JSON.parse(await readBody(url));
    const draws = normalizeRows(payload, normalizeRow);
    if (!Array.isArray(payload) || draws.length === 0) {
      throw new Error(`${label} returned no usable draws`);
    }
    console.log(`${label}: ${draws.length} draws, newest ${draws[0].drawDate}`);
    return { ok: true, draws };
  } catch (error) {
    console.warn(`${label} fetch failed, keeping the last good copy. ${error.message}`);
    return { ok: false, draws: [] };
  }
}

async function loadEmbeds(url) {
  try {
    const videos = pickOfficialEmbeds(parseYoutubeFeed(await readBody(url)));
    if (videos.length === 0) throw new Error("feed had no matching drawing videos");
    console.log(`YouTube embeds: ${videos.map((video) => video.title).join("; ")}`);
    return { ok: true, videos };
  } catch (error) {
    console.warn(`YouTube feed failed, keeping the last good embeds. ${error.message}`);
    return { ok: false, videos: [] };
  }
}

export async function refreshResults() {
  const now = process.env.RESULTS_NOW ? new Date(process.env.RESULTS_NOW) : new Date();
  const since = windowStart(now, HISTORY_MONTHS);
  const fetchedAt = now.toISOString();
  const powerballUrl = process.env.RESULTS_POWERBALL_URL
    || endpoint(POWERBALL_SOURCE.api, "draw_date,winning_numbers,multiplier,double_play_winning_numbers", since);
  const megaUrl = process.env.RESULTS_MEGA_URL
    || endpoint(MEGA_SOURCE.api, "draw_date,winning_numbers,mega_ball,multiplier", since);
  const embedsUrl = process.env.RESULTS_EMBEDS_URL || YOUTUBE_FEED_URL;

  const [powerball, megaMillions, embeds] = await Promise.all([
    loadDraws("Powerball", powerballUrl, normalizePowerballRow),
    loadDraws("Mega Millions", megaUrl, normalizeMegaRow),
    loadEmbeds(embedsUrl)
  ]);

  const previous = readPrevious();
  const { next, changed } = applyFetch(previous.snapshot, { fetchedAt, since, powerball, megaMillions, embeds });
  if (!changed) {
    if (!previous.readable) {
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, `${JSON.stringify(emptySnapshot(), null, 2)}\n`);
      console.log("Wrote an empty snapshot so the build can still prerender.");
      return { changed: true, outPath };
    }
    console.log("Snapshot unchanged. Left the saved file alone.");
    return { changed: false, outPath };
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`Wrote ${outPath}`);
  return { changed: true, outPath };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  refreshResults()
    .then(() => process.exit(0))
    .catch((error) => {
      console.warn(`Results refresh hit an unexpected error and kept the last good file. ${error.message}`);
      process.exit(0);
    });
}
