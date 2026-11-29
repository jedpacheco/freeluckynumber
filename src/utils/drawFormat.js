const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export function formatDrawDate(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || ""));
  if (!match) return String(isoDate || "");
  const month = MONTHS[Number(match[2]) - 1];
  if (!month) return String(isoDate);
  return `${month} ${Number(match[3])}, ${match[1]}`;
}

export function formatTimestamp(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    dateStyle: "long",
    timeStyle: "short"
  }).format(date);
  return `${formatted} ET`;
}

export function displayNumber(token) {
  const text = String(token ?? "");
  if (/^\d+$/.test(text)) return String(Number(text));
  return text;
}
