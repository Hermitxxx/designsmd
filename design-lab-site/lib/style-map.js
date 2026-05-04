export const STYLE_FILTER_ORDER = [
  "Editorial",
  "Minimal",
  "Gameplay",
  "Technical",
  "Finance",
  "News",
  "Fashion",
  "Music",
  "Healthcare",
  "Food",
  "Travel",
  "Social",
  "Education",
  "Automotive",
  "Nature"
];

export const STYLE_BY_BRAND = {
  vercel: "Minimal",
  linear: "Minimal",
  supabase: "Technical",
  sentry: "Technical",
  resend: "Editorial",
  warp: "Technical",
  figma: "Editorial",
  framer: "Minimal",
  webflow: "Technical",
  raycast: "Minimal",
  notion: "Editorial",
  stripe: "Finance",
  revolut: "Finance",
  coinbase: "Finance",
  mastercard: "Finance",
  cursor: "Technical",
  superhuman: "Minimal",
  elevenlabs: "Music",
  airtable: "Technical",
  zapier: "Technical",
  intercom: "Social",
  airbnb: "Travel",
  "cal-com": "Minimal",
  mintlify: "Editorial"
};

export function styleToDirectory(styleLabel) {
  return String(styleLabel || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-");
}

export function attachStyleCategory(entries) {
  return entries.map((entry) => ({
    ...entry,
    styleCategory: STYLE_BY_BRAND[entry.slug] || "Minimal"
  }));
}
