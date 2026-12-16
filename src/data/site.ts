export const site = {
  name: "ONEXT Generation",
  tagline: "Showcasing Oman's Next Generation",
  description:
    "منصة ONEXT مساحة رقمية تجمع المواهب والابتكارات والإبداعات الطلابية في مؤسسات التعليم العالي بسلطنة عُمان.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  instagram: { handle: "@onext.om", url: "https://www.instagram.com/onext.om/", dm: "https://ig.me/m/onext.om" },
  /** Set once the initiative has an official address; the footer and contact page pick it up. */
  email: null as string | null,
};

export const mainNav = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "عن المبادرة" },
  { href: "/month", label: "مؤسسة الشهر" },
  { href: "/tracks", label: "المسارات" },
  { href: "/talents", label: "الموهوبون" },
  { href: "/contact", label: "تواصل معنا" },
];

/** Only what the header does not already offer, plus the essentials. */
export const footerNav = [
  { href: "/about", label: "عن المبادرة" },
  { href: "/competition", label: "المنافسة السنوية" },
  { href: "/institutions", label: "المؤسسات التعليمية" },
  { href: "/contact", label: "تواصل معنا" },
  { href: "/privacy", label: "سياسة الخصوصية" },
];
