export const COMPANY_CONFIG = {
  name: "Adeomotayo Limited",
  shortName: "Adeomotayo",
  tagline:
    "Solar-powered cold rooms and cooling logistics that stop post-harvest loss for farmers, businesses and health providers.",
  city: "Lagos & Ogun State, Nigeria",
  phoneDisplay: "+234 806 980 0549",
  phoneHref: "tel:+2348069800549",
  whatsappNumber: "2348069800549",
  email: "hello@adeomotayo.com",
  workingHours: "Mon – Sat: 7:00 AM – 6:00 PM",
  social: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
