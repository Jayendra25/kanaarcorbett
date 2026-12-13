export const NEW_YEAR_OFFER = {
  /** Master toggle: set to false to hide all New Year 2027 offer UI site-wide */
  enabled: true,

  /** Poster image saved at /public/images/new-year-2027.webp */
  posterSrc: "/images/new-year-2027.webp",
  posterWidth: 819,
  posterHeight: 1024,
  posterAlt:
    "Hotel Kanaar Corbett New Year 2027 Package poster — 3 Days / 2 Nights from 30 Dec 2026 to 1 Jan 2027 featuring DJ night, bonfire, games, unlimited snacks, mocktails, and veg & non-veg dinner. Only 6 rooms left.",

  /** Dedicated offer route */
  offerPath: "/new-year-2027",

  /** Contact numbers */
  phoneTel: "+917417747918",
  phoneDisplay: "+91 7417 747 918",
  phone2Tel: "+918954389999",
  phone2Display: "+91 89543 89999",

  /** WhatsApp enquiry */
  whatsappNumber: "917417747918",
  whatsappPrefill:
    "Hi, I want to book the New Year 2027 package at Hotel Kanaar Corbett.",

  /** Availability & dates (IST +05:30) */
  roomsLeft: 6,
  checkInDate: "2026-12-30T12:00:00+05:30",
  endDate: "2027-01-01T23:59:00+05:30",

  /** Copy */
  tagline: "Celebrate, Unwind & Welcome 2027 in Style...",
} as const;

/**
 * Returns the WhatsApp deep-link with prefilled text.
 */
export function getNewYearWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? NEW_YEAR_OFFER.whatsappPrefill);
  return `https://wa.me/${NEW_YEAR_OFFER.whatsappNumber}?text=${text}`;
}

/**
 * Returns true when the offer is enabled and endDate has not yet passed.
 */
export function isNewYearOfferActive(nowMs: number = Date.now()): boolean {
  if (!NEW_YEAR_OFFER.enabled) return false;
  const endMs = Date.parse(NEW_YEAR_OFFER.endDate);
  if (Number.isNaN(endMs)) return false;
  return nowMs <= endMs;
}
