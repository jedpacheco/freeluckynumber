// Pure helpers for the NY Open Data snapshot and the official YouTube embeds.
// The CLI in fetch-results.mjs is the only piece that talks to the network.

const YT_ID = /^[A-Za-z0-9_-]{6,}$/;

export function windowStart(now = new Date(), months = 6) {
  const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  date.setUTCMonth(date.getUTCMonth() - months);
  return date.toISOString().slice(0, 10);
}

function cleanMultiplier(value) {
  if (value === null || value === undefined || value === "") return null;
  const text = String(value).trim();
  if (!text) return null;
  if (/^\d+$/.test(text)) return String(Number(text));
  return text;
}

function splitBalls(value) {
  return String(value || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function drawDate(value) {
  const match = /^(\d{4}-\d{2}-\d{2})/.exec(String(value || ""));
  return match ? match[1] : null;
}

export function normalizePowerballRow(row) {
  if (!row || typeof row !== "object") return null;
  const date = drawDate(row.draw_date);
  const parts = splitBalls(row.winning_numbers);
  if (!date || parts.length < 2) return null;
  const doublePlay = splitBalls(row.double_play_winning_numbers);
  return {
    drawDate: date,
    rawNumbers: parts.join(" "),
    numbers: parts.slice(0, -1),
    bonus: parts[parts.length - 1],
    multiplier: cleanMultiplier(row.multiplier),
    extraRaw: doublePlay.length >= 2 ? doublePlay.join(" ") : null,
    extraNumbers: doublePlay.length >= 2 ? doublePlay.slice(0, -1) : null,
    extraBonus: doublePlay.length >= 2 ? doublePlay[doublePlay.length - 1] : null
  };
}

export function normalizeMegaRow(row) {
  if (!row || typeof row !== "object") return null;
  const date = drawDate(row.draw_date);
  const parts = splitBalls(row.winning_numbers);
  if (!date || parts.length < 1) return null;
  const mega = String(row.mega_ball ?? "").trim();
  return {
    drawDate: date,
    rawNumbers: parts.join(" "),
    numbers: parts,
    bonus: mega || null,
    multiplier: cleanMultiplier(row.multiplier),
    extraRaw: null,
    extraNumbers: null,
    extraBonus: null
  };
}

export function normalizeRows(rows, normalizeRow) {
  if (!Array.isArray(rows)) return [];
  const byDate = new Map();
  for (const row of rows) {
    const draw = normalizeRow(row);
    if (!draw) continue;
    if (!byDate.has(draw.drawDate)) byDate.set(draw.drawDate, draw);
  }
  return [...byDate.values()].sort((a, b) => b.drawDate.localeCompare(a.drawDate));
}

function decodeXml(value) {
  return String(value)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

export function parseYoutubeFeed(xml) {
  const entries = [];
  const blocks = String(xml || "").split("<entry>").slice(1);
  for (const block of blocks) {
    const id = (block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1];
    const title = decodeXml((block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
    const published = (block.match(/<published>([^<]+)<\/published>/) || [])[1] || "";
    if (!id || !YT_ID.test(id) || !title) continue;
    entries.push({ id, title, published });
  }
  return entries;
}

export function pickOfficialEmbeds(entries, limit = 3) {
  const picked = [];
  const take = (pattern) => {
    if (picked.length >= limit) return;
    const hit = entries.find((entry) => pattern.test(entry.title) && !picked.some((item) => item.id === entry.id));
    if (hit) picked.push({ id: hit.id, title: hit.title, published: hit.published || "" });
  };
  take(/powerball/i);
  take(/mega millions/i);
  take(/florida lotto|fantasy 5|jackpot triple play/i);
  if (picked.length < 2) take(/pick (evening|midday)/i);
  return picked.slice(0, limit);
}

export function emptySnapshot() {
  return {
    generatedBy: "scripts/fetch-results.mjs",
    powerball: { fetchedAt: null, since: null, draws: [] },
    megaMillions: { fetchedAt: null, since: null, draws: [] },
    embeds: { fetchedAt: null, videos: [] }
  };
}

function sameJson(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

// Successful sections replace the saved copy only when the draws or videos change.
// A failed section keeps whatever was already saved.
export function applyFetch(previous, results) {
  const base = previous && typeof previous === "object" ? previous : emptySnapshot();
  const next = {
    generatedBy: "scripts/fetch-results.mjs",
    powerball: base.powerball || emptySnapshot().powerball,
    megaMillions: base.megaMillions || emptySnapshot().megaMillions,
    embeds: base.embeds || emptySnapshot().embeds
  };
  let changed = false;

  if (results.powerball?.ok && !sameJson(next.powerball.draws || [], results.powerball.draws)) {
    next.powerball = {
      fetchedAt: results.fetchedAt,
      since: results.since,
      draws: results.powerball.draws
    };
    changed = true;
  }
  if (results.megaMillions?.ok && !sameJson(next.megaMillions.draws || [], results.megaMillions.draws)) {
    next.megaMillions = {
      fetchedAt: results.fetchedAt,
      since: results.since,
      draws: results.megaMillions.draws
    };
    changed = true;
  }
  if (results.embeds?.ok && !sameJson(next.embeds.videos || [], results.embeds.videos)) {
    next.embeds = {
      fetchedAt: results.fetchedAt,
      videos: results.embeds.videos
    };
    changed = true;
  }
  return { next, changed };
}
