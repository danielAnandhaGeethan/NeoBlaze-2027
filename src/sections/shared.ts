import { data } from "../data";
import type { EventMode } from "../types";

const escapes: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Escapes text for use inside HTML, so text typed into the editor form can never inject markup. */
export function esc(text: string): string {
  return text.replace(/[&<>"']/g, (c) => escapes[c] ?? c);
}

/** Line icons (24x24, drawn in the current text colour). Names are used by `icon`, `eventBadge` and data.generalRules. */
const iconPaths: Record<string, string> = {
  music: `<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>`,
  brush: `<path d="M18.4 2.6 14 7l-1.6-1.6a2 2 0 0 0-2.8 0L8 7l9 9 1.6-1.6a2 2 0 0 0 0-2.8L17 10l4.4-4.4a2.1 2.1 0 1 0-3-3z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/>`,
  megaphone: `<path d="m3 11 18-5v12L3 14z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>`,
  mime: `<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>`,
  book: `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`,
  gift: `<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/>`,
  sparkles: `<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>`,
  play: `<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>`,
  camera: `<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>`,
  user: `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
  clock: `<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>`,
  church: `<path d="M12 2v4M10 4h4"/><path d="m12 6-7 5v10h14V11z"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>`,
  shield: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>`,
  gavel: `<path d="m14 13-8.4 8.4a2 2 0 0 1-2.8-2.8L11.2 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>`,
  pin: `<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>`,
  phone: `<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>`,
  calendar: `<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>`,
};

/** Which icon each event shows on its badge, by event id; any other id falls back to "sparkles". */
const eventIcons: Record<string, string> = {
  singing: "music",
  painting: "brush",
  "block-and-tackle": "megaphone",
  mime: "mime",
  quiz: "book",
  "surprise-event": "gift",
  "treasure-hunt": "sparkles",
  reels: "play",
  "light-photography": "camera",
};

/** Inline SVG line icon in the current text colour; an unknown name shows "sparkles". */
export function icon(name: string, size = 20): string {
  const paths = iconPaths[name] ?? iconPaths["sparkles"];
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

/** Hexagon badge with the event's icon, like the badges on the invitation. */
export function eventBadge(eventId: string): string {
  return `<span class="badge" aria-hidden="true">${icon(eventIcons[eventId] ?? "sparkles", 22)}</span>`;
}

/** Flame and cross divider; pass a justify-* class to align it. */
export function ornament(align = "justify-center"): string {
  const flame = `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z"/></svg>`;
  const cross = `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M11 2h2v6h6v2h-6v12h-2V10H5V8h6z"/></svg>`;
  return `<div class="my-6 flex items-center gap-3 text-primary ${align}" aria-hidden="true">${flame}<span class="h-px w-12 bg-current"></span>${cross}<span class="h-px w-12 bg-current"></span>${flame}</div>`;
}

/** Chapter numeral and label above a large section title, followed by the divider; every section uses it so headings stay identical. */
export function sectionHeading(numeral: string, label: string, title: string): string {
  return `
    <p class="font-display text-xs font-bold uppercase tracking-[0.25em] text-primary">${numeral}. ${label}</p>
    <h2 class="mt-3 text-4xl font-bold leading-tight sm:text-5xl">${title}</h2>
    ${ornament()}`;
}

/** Plum "Online" or gold "On-site" pill tag; the wording comes from data.tagLabels. */
export function eventTag(mode: EventMode): string {
  const colours = mode === "online" ? "bg-tag-online text-on-tag-online" : "bg-tag-offline text-on-tag-offline";
  return `<span class="inline-block rounded-full px-3 py-1 font-display text-[11px] font-bold uppercase tracking-widest ${colours}">${data.tagLabels[mode]}</span>`;
}

/** mailto: link with an optional prefilled subject and body. */
export function mailtoLink(email: string, subject?: string, body?: string): string {
  const query = [subject && `subject=${encodeURIComponent(subject)}`, body && `body=${encodeURIComponent(body)}`]
    .filter(Boolean)
    .join("&");
  return `mailto:${email}${query ? `?${query}` : ""}`;
}
