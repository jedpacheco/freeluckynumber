import { CONTACT_EMAIL } from "./siteContact.js";

// Hand-approved community listings. Leave this empty until the owner adds one.
// Shape of an item:
// {
//   name: "North Star Books",
//   description: "A neighborhood bookshop with a reading nook.",
//   url: "https://example.com/north-star",
//   logo: "/spotlights/north-star.svg", // optional; a site path or an https URL
//   sponsored: false
// }
// sponsored: true switches the link to rel="sponsored" and shows a Sponsored label.
export const communitySpotlights = [];

export const SPOTLIGHT_SUBJECT = "Community spotlight submission";

export const PERMISSION_SENTENCE =
  "I grant LuckyVibe Daily permission to display this name, description, URL, and logo on freeluckynumber.com.";

export function spotlightRel(item) {
  return item && item.sponsored ? "sponsored noopener" : "nofollow noopener";
}

export function safeHttpUrl(value) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return null;
  }
  return null;
}

export function safeLogo(value) {
  if (typeof value !== "string" || value.length === 0) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  return safeHttpUrl(value);
}

export function spotlightMailto({ name = "", description = "", url = "", logo = "" } = {}) {
  const body = [
    `Name: ${name}`,
    `One-line description: ${description}`,
    `URL: ${url}`,
    `Logo (optional): ${logo}`,
    "",
    PERMISSION_SENTENCE
  ].join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(SPOTLIGHT_SUBJECT)}&body=${encodeURIComponent(body)}`;
}
