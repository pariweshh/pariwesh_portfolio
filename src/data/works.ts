export interface Work {
  id: string;
  title: string;
  type: string;
  year: string;
  logoSrc: string;
  logoColorSrc: string;
  logoWidth: number;
  logoHeight: number;
  logoMaxW: string;
  logoMaxWMobile: string;
  bannerSrc: string;
  description: string;
  challenge: string;
  role: string;
  services: string[];
  images: string[];
}

export const works: Work[] = [
  {
    id: "understood",
    title: "Understood",
    type: "Product design | Visual branding",
    year: "2026",
    logoSrc: "/understood_logo.svg",
    logoColorSrc: "/understood_logo_color.svg",
    logoWidth: 370,
    logoHeight: 79,
    logoMaxW: "40%",
    logoMaxWMobile: "70%",
    bannerSrc: "/understood_banner.webp",
    description: "Understood is a learning insights platform used primarily across Belgium and Netherlands that helps parents better interpret a child's academic progress through simplified visualizations and contextual feedback. The system was designed to reduce cognitive overload while making educational performance more transparent and meaningful.",
    challenge: "Parents lack a reliable way to understand whether a child has genuinely understood daily lessons beyond verbal reassurance or test scores. The challenge was to design a simple, interpretable system that helps surface comprehension gaps early while making learning progress more visible and actionable.",
    role: "Sole designer responsible for the complete product experience. from branding and visual systems to UX flows, interaction decisions, and high-fidelity interfaces.",
    services: ["Product design", "Visual branding", "Graphic design", "Interaction design"],
    images: [
      "/Understood_logo_guides.webp",
      "/Understood_screens.webp",
      "/Understood_illustration.webp",
      "/Understood_graphics.webp",
    ]
  },
  {
    id: "rameshwaram",
    title: "The Rameshwaram Cafe",
    type: "Marketing website",
    year: "2025",
    logoSrc: "/rameshwaram_logo.svg",
    logoColorSrc: "/rameshwaram_logo_color.svg",
    logoWidth: 559,
    logoHeight: 140,
    logoMaxW: "52%",
    logoMaxWMobile: "90%",
    bannerSrc: "/rameshwaram_banner.webp",
    description: "Rameshwaram Cafe is what happens when authentic South Indian food meets serious business ambition - a brand that went from a single Bengaluru outlet to one of the fastest-growing food names in India, powered almost entirely by the kind of word-of-mouth money can't buy.",
    challenge: "Redesign Rameshwaram Cafe's marketing website from the ground up — new visual language, modern experience, but every pixel still has to smell like filter coffee and ghee roast.",
    role: "Sole visual designer, responsible for defining the visual language and art direction to support the next phase of growth for one of India's fastest-rising food brands.",
    services: ["Website design", "Visual branding"],
    images: [
      "/rameshwaram_graphic.webp",
      "/rameshwaram_kaarana.webp",
      "/rameshwaram_UI.webp",
      "/rameshwaram_roots.webp"
    ]
  },
  {
    id: "hattikaapi",
    title: "Hatti Kaapi",
    type: "Marketing website",
    year: "2025",
    logoSrc: "/hattikaapi_logo.svg",
    logoColorSrc: "/hattikaapi_logo_color.svg",
    logoWidth: 390,
    logoHeight: 126,
    logoMaxW: "45%",
    logoMaxWMobile: "80%",
    bannerSrc: "/hatti_banner.webp",
    description: "Hatti Kaapi is one of South India's most recognised filter coffee brands - built on a singular commitment to authenticity, tradition, and the kind of consistency that turns first-time customers into regulars for life.",
    challenge: "Redesign the ecommerce experience for one of South India's most beloved filter coffee brands, translating the warmth and authenticity of Hatti Kaapi's physical experience into a digital storefront that feels just as familiar.",
    role: "Sole visual designer, responsible for defining the visual language and art direction for one of India's most trusted names in filter coffee.",
    services: ["Website design", "Visual branding"],
    images: [
      "/hatti_product.webp",
      "/hatti_UI.webp",
      "/hatti_cards.webp",
      "/hatti_route.webp"
    ]
  },
  {
    id: "sudharma",
    title: "Sudharma Estates",
    type: "Visual branding",
    year: "2025",
    logoSrc: "/sudharma_logo.svg",
    logoColorSrc: "/sudharma_logo_color.svg",
    logoWidth: 343,
    logoHeight: 106,
    logoMaxW: "35%",
    logoMaxWMobile: "65%",
    bannerSrc: "/sudharma_banner.webp",
    description: "Sudharma Estates is a plantation company based in Kerala, with cardamom and pepper estates located in the rich terrains of Kattappana, Idukki. Specializing in premium cardamom, tea, coffee, pepper, and rubber, they bring decades of passion and expertise in sustainable farming to both local and international markets, with a strong focus on quality and authenticity.",
    challenge: "Build a visual identity for a spice and FMCG brand where every design decision has to feel grown, not manufactured - in a category where everyone claims authenticity and very few can show it.",
    role: "Visual designer responsible for defining the visual language and art direction and package design for a successful market entry.",
    services: ["Packaging design", "Visual branding"],
    images: [
      "/sudharma_cardamom.webp",
      "/sudharma_palette.webp",
      "/sudharma_essence.webp",
      "/sudharma_illustration.webp",
      "/sudharma_plantation.webp",
      "/sudharma_logo.webp"
    ]
  },
  {
    id: "harley",
    title: "Harley-Davidson X440",
    type: "Marketing website",
    year: "2023",
    logoSrc: "/HDx440_logo.svg",
    logoColorSrc: "/HDx440_logo_color.svg",
    logoWidth: 347,
    logoHeight: 103,
    logoMaxW: "40%",
    logoMaxWMobile: "75%",
    bannerSrc: "/harley_banner.webp",
    description: "The Harley-Davidson X440 is where an American icon met Indian engineering - a roadster born from the partnership between Harley-Davidson and Hero MotoCorp. Launched in 2023, it was the first motorcycle to come out of that collaboration, and it arrived with something to prove.",
    challenge: "Design a full fledged marketing website within the strict Harley Davidson brand guidelines for Hero's Premia segment of motorcycles.",
    role: "Senior visual designer in the Premia marketing website team, defining the visual language and art direction for a successful market entry.",
    services: ["Website design", "Visual branding"],
    images: [
      "/harley_mockup.webp",
      "/harley_teaser.webp",
      "/harley_ui.webp",
      "/harley_logo.webp"
    ]
  },
  {
    id: "karizma",
    title: "Karizma XMR",
    type: "Marketing website",
    year: "2023",
    logoSrc: "/Karizma_logo.svg",
    logoColorSrc: "/Karizma_logo.svg",
    logoWidth: 396,
    logoHeight: 93,
    logoMaxW: "45%",
    logoMaxWMobile: "90%",
    bannerSrc: "/karizma_banner.webp",
    description: "The Karizma XMR is Hero MotoCorp's answer to a question a generation of Indian riders never stopped asking - when is it coming back. First launched in 2003, the original Karizma was a cult machine; the XMR, arriving in 2023, brought that name back with a fully modern 210cc liquid-cooled engine and everything the original could only dream of.",
    challenge: "Design a full fledged marketing website with brand new visuals and theme but keeping the legacy and essence of the original Karizma intact.",
    role: "Senior visual designer in the Premia marketing website team, defining the visual language and art direction for a successful market entry.",
    services: ["Website design", "Visual branding"],
    images: [
      "/karizma_mobile.webp",
      "/karizma_mockup.webp",
      "/karizma_teaser.webp",
      "/karizma_ui.webp"
    ]
  }
];
