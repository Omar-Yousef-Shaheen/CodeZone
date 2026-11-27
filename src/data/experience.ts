export const experience = [
  {
    company: "MECKO.KSA",
    title: "Frontend & WordPress Developer",
    date: "Present",
    current: true,
    bullets: [
      "Develop frontend interfaces and WordPress pages.",
      "Implement website updates within the assigned development scope.",
    ],
  },
  {
    company: "Trendscape",
    current: true,
    title: "Frontend Developer | WordPress Specialist",
    date: "Jan 2025 – Present",
    bullets: [
      "Build and manage e-commerce websites with WordPress, WooCommerce, and Shopify.",
      "Customize storefronts and improve responsive behavior, performance, and usability.",
    ],
  },
  {
    company: "Tactful.ai",
    current: false,
    title: "WordPress Developer",
    date: "Aug 2025 – Jan 2026",
    bullets: [
      "Developed and customized responsive WordPress websites and user-facing layouts.",
      "Implemented UI and performance improvements using Elementor, Elementor Pro, and custom WordPress solutions.",
    ],
  },
  {
    company: "Loc&More",
    current: false,
    title: "WordPress Developer",
    date: "Jul 2024 – Jan 2025",
    bullets: [
      "Maintained and optimized business websites for performance and responsiveness.",
      "Customized WordPress pages and components to meet client requirements and improve usability.",
    ],
  },
  {
    company: "loc&play",
    title: "Support Freelancer",
    date: "Support Freelancer",
    current: false,
    bullets: [
      "Provide freelance support for the Loc & Play website.",
      "Assist with WordPress website work within the agreed support scope.",
    ],
  },
  {
    company: "Tawasol365",
    current: false,
    title: "Freelance WordPress Developer",
    date: "Freelance",
    bullets: [
      "Built and managed business websites using WordPress and Elementor.",
      "Improved page structure, UI, performance, and responsive behavior across screen sizes.",
    ],
  },
];

export type ExperienceItem = (typeof experience)[number];
