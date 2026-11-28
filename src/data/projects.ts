import mecoImage from "../assets/images/projects/meco-mecoksa-com.webp";
import tec_nation_group_technation_eg_comImage from "../assets/images/projects/tec-nation-group-technation-eg-com.webp";
import de_valeur_devaleur_eg_comImage from "../assets/images/projects/de-valeur-devaleur-eg-com.webp";
import gizay_gizay_noImage from "../assets/images/projects/gizay-gizay-no.webp";
import sard_sardsa_comImage from "../assets/images/projects/sard-sardsa-com.webp";
import sevenskeImage from "../assets/images/projects/sevenske-com.png";
import zadeenImage from "../assets/images/projects/zaiden-com.png";
import thinkPinkImage from "../assets/images/projects/think-pink-com.jpg";
import aroBeautyImage from "../assets/images/projects/arobeauty-com.jpg";
import lazyLamaImage from "../assets/images/projects/lazylamaeg-com.jpg";
import yasyaImage from "../assets/images/projects/yasya-eg.-om.jpg";

const projectImages = import.meta.glob("../assets/images/project-thumbnails/*.jpg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const supplementalProjectImages: Record<string, string> = {
  "meco-mecoksa-com.webp": mecoImage,
  "tec-nation-group-technation-eg-com.webp": tec_nation_group_technation_eg_comImage,
  "de-valeur-devaleur-eg-com.webp": de_valeur_devaleur_eg_comImage,
  "gizay-gizay-no.webp": gizay_gizay_noImage,
  "sard-sardsa-com.webp": sard_sardsa_comImage,
  "think-pink-com.jpg": thinkPinkImage,
  "arobeauty-com.jpg": aroBeautyImage,
  "lazylamaeg-com.jpg": lazyLamaImage,
  "yasya-eg.-om.jpg": yasyaImage,
  "sevenske-com.png": sevenskeImage,
  "zaiden-com.png": zadeenImage,
};

export type ProjectCategory =
  | "wordpress-woocommerce"
  | "shopify"
  | "portfolio"
  | "development-improvements";
export type ProjectPlatform = "WordPress / WooCommerce" | "Shopify";
export type ProjectRole = "Full Build" | "Development & Improvements";
export type ProjectSiteType = "Ecommerce" | "Portfolio Website" | "Business Website";
export type ProjectSource =
  | "CZ Pixel Project"
  | "Direct Freelance Project"
  | "Built while working with Trendscape Agency"
  | "Built while working with Tawasol365";

export type LocalizedProjectText = {
  readonly en: string;
  readonly ar: string;
};

export type Project = {
  readonly id: string;
  title: string;
  description: string;
  image: string;
  liveDemoUrl: string;
  category: ProjectCategory;
  platform: ProjectPlatform;
  siteType: ProjectSiteType;
  role?: ProjectRole;
  projectType?: string;
  contribution?: string;
  source?: ProjectSource;
  categoryLabel?: string;
  localizedTitle?: LocalizedProjectText;
  localizedDescription?: LocalizedProjectText;
  localizedPlatformLabel?: LocalizedProjectText;
  services?: readonly string[];
};

type ProjectSeed = Omit<
  Project,
  "id" | "image" | "role" | "source" | "siteType" | "projectType" | "contribution"
> & {
  id?: string;
  imageFile: string;
  role?: ProjectRole;
  siteType?: ProjectSiteType;
  projectType?: string;
  contribution?: string;
  source?: ProjectSource;
  inferMissingMetadata?: boolean;
};

const imageFor = (fileName: string) => {
  const thumbnailFile = fileName.replace(/\.png$/i, ".jpg");
  const image =
    projectImages[`../assets/images/project-thumbnails/${thumbnailFile}`] ??
    supplementalProjectImages[fileName];
  if (!image) throw new Error(`Missing project image: ${fileName}`);
  return image;
};

const directFreelanceProjects = new Set([
  "Tactful AI",
  "Loc & More",
  "Loc & Play",
  "Sora Beauty Store",
  "Retro Furniture",
  "Lahmawy",
  "Heelex Store",
  "El Ghonemy Coffee",
  "Homers EG",
  "Zadeen",
  "Sevenske",
]);

const tawasolProjects = new Set(["SquaresDev", "Tawasol 365", "Ventures Business Academy"]);

const czPixelProjects = new Set(["KGS Hospital", "Abu Rwes", "Ziara Online", "Kaza Moda"]);

const projectSeeds: ProjectSeed[] = [
  {
    "id": "meco-mecoksa-com",
    "title": "MECO",
    "description": "An engineering consultancy website presenting design, supervision, and licensing services in Riyadh.",
    "imageFile": "meco-mecoksa-com.webp",
    "liveDemoUrl": "https://mecoksa.com/",
    "category": "wordpress-woocommerce",
    "platform": "WordPress / WooCommerce",
    "siteType": "Business Website",
    "role": "Full Build",
    "inferMissingMetadata": false,
    "localizedPlatformLabel": {
      "en": "WordPress",
      "ar": "WordPress"
    }
  },

  {
    "id": "tec-nation-group-technation-eg-com",
    "title": "TEC Nation Group",
    "description": "A construction and fit-out company website with service information, a portfolio, and meeting enquiries.",
    "imageFile": "tec-nation-group-technation-eg-com.webp",
    "liveDemoUrl": "https://technation-eg.com/",
    "category": "wordpress-woocommerce",
    "platform": "WordPress / WooCommerce",
    "siteType": "Business Website",
    "role": "Full Build",
    "inferMissingMetadata": false,
    "localizedPlatformLabel": {
      "en": "WordPress",
      "ar": "WordPress"
    }
  },
  {
    "id": "de-valeur-devaleur-eg-com",
    "title": "DE VALEUR",
    "description": "A Shopify storefront presenting handcrafted ceramics, product collections, and shopping links.",
    "imageFile": "de-valeur-devaleur-eg-com.webp",
    "liveDemoUrl": "https://devaleur-eg.com/?pb=0",
    "category": "shopify",
    "platform": "Shopify",
    "siteType": "Ecommerce",
    "role": "Full Build",
    "inferMissingMetadata": false
  },
  {
    "id": "gizay-gizay-no",
    "title": "GIZAY",
    "description": "A Shopify store presenting Egyptian cotton home textiles, brand information, and product browsing.",
    "imageFile": "gizay-gizay-no.webp",
    "liveDemoUrl": "https://gizay.no/?pb=0",
    "category": "shopify",
    "platform": "Shopify",
    "siteType": "Ecommerce",
    "role": "Full Build",
    "inferMissingMetadata": false
  },
  {
    "id": "sard-sardsa-com",
    "title": "SARD",
    "description": "A company website presenting integrated finishing services, real estate development, and project information.",
    "imageFile": "sard-sardsa-com.webp",
    "liveDemoUrl": "https://sardsa.com/",
    "category": "wordpress-woocommerce",
    "platform": "WordPress / WooCommerce",
    "siteType": "Business Website",
    "role": "Full Build",
    "inferMissingMetadata": false,
    "localizedPlatformLabel": {
      "en": "WordPress",
      "ar": "WordPress"
    }
  },
  {
    title: "Yasya EG",
    description: "A modest-fashion Shopify storefront presenting clothing collections through campaign imagery and clear paths to explore the catalog.",
    imageFile: "yasya-eg.-om.jpg",
    liveDemoUrl: "https://yasya-eg.com/",
    category: "shopify",
    platform: "Shopify",
    role: "Full Build",
    source: "CZ Pixel Project",
    inferMissingMetadata: false,
  },
  {
    title: "Lazy Lama EG",
    description: "A Shopify clothing store with a comfort-focused presentation, lifestyle photography, and collection browsing centered on everyday wear.",
    imageFile: "lazylamaeg-com.jpg",
    liveDemoUrl: "https://lazylamaeg.com/",
    category: "shopify",
    platform: "Shopify",
    role: "Full Build",
    source: "CZ Pixel Project",
    inferMissingMetadata: false,
  },
  {
    title: "Think Pink",
    description: "A beauty Shopify storefront with vibrant campaign visuals, prominent new arrivals, and product collections focused on beauty essentials.",
    imageFile: "think-pink-com.jpg",
    liveDemoUrl: "https://thinkpinkeg.com/",
    category: "shopify",
    platform: "Shopify",
    role: "Full Build",
    source: "CZ Pixel Project",
    inferMissingMetadata: false,
  },
  {
    title: "KGS Hospital",
    description: "Complete WordPress website development from planning to launch, including website structure, responsive implementation, and performance optimization.",
    localizedDescription: {
      en: "Complete WordPress website development from planning to launch, including website structure, responsive implementation, and performance optimization.",
      ar: "تطوير موقع WordPress بالكامل بداية من التخطيط والتنفيذ وحتى الإطلاق، مع تجهيز الهيكل، التصميم المتجاوب، وتحسين الأداء.",
    },
    imageFile: "kgs-egypt.jpg",
    liveDemoUrl: "https://kgs-egy.com/",
    category: "wordpress-woocommerce",
    categoryLabel: "WordPress Development",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
    projectType: "Full Website Development",
    contribution: "WordPress, Website Development, Responsive Design, Performance Optimization",
    services: [
      "WordPress",
      "Website Development",
      "Responsive Design",
      "Performance Optimization",
    ],
  },
  {
    title: "Abu Rwes",
    description: "Shopify store customization and theme development, rebuilding sections, improving user experience, and preparing the store for better conversion.",
    localizedDescription: {
      en: "Shopify store customization and theme development, rebuilding sections, improving user experience, and preparing the store for better conversion.",
      ar: "تخصيص وتطوير متجر Shopify من خلال تعديل وإعادة بناء أجزاء الثيم، تحسين تجربة المستخدم، وتجهيز المتجر بشكل أفضل للبيع.",
    },
    imageFile: "abu-rwes.jpg",
    liveDemoUrl: "https://urwes.com/",
    category: "shopify",
    categoryLabel: "Shopify Development",
    platform: "Shopify",
    role: "Development & Improvements",
    projectType: "Shopify Store Development & Theme Customization",
    contribution: "Shopify, Theme Customization, E-commerce Development, UX Improvements",
    services: [
      "Shopify",
      "Theme Customization",
      "E-commerce Development",
      "UX Improvements",
    ],
  },
  {
    title: "Ziara Online",
    description: "Shopify theme optimization project focused on improving performance, fixing theme issues, and enhancing the overall shopping experience.",
    localizedDescription: {
      en: "Shopify theme optimization project focused on improving performance, fixing theme issues, and enhancing the overall shopping experience.",
      ar: "تحسين متجر Shopify من خلال معالجة مشاكل الثيم، رفع الأداء، وتحسين تجربة الشراء.",
    },
    imageFile: "ziara-online.jpg",
    liveDemoUrl: "https://ziaraonline.com/",
    category: "shopify",
    categoryLabel: "Shopify Optimization",
    platform: "Shopify",
    role: "Development & Improvements",
    projectType: "Shopify Theme Improvement",
    contribution: "Shopify, Performance Optimization, Theme Fixes, Frontend Improvements",
    services: [
      "Shopify",
      "Performance Optimization",
      "Theme Fixes",
      "Frontend Improvements",
    ],
  },
  {
    title: "Kaza Moda",
    description: "Shopify theme troubleshooting and customization, resolving header and footer issues and improving the overall storefront experience.",
    localizedDescription: {
      en: "Shopify theme troubleshooting and customization, resolving header and footer issues and improving the overall storefront experience.",
      ar: "معالجة وتطوير ثيم Shopify من خلال حل مشاكل الهيدر والفوتر وتحسين تجربة المتجر بالكامل.",
    },
    imageFile: "kaza-moda.jpg",
    liveDemoUrl: "https://kazamoda.com/",
    category: "shopify",
    categoryLabel: "Shopify Theme Customization",
    platform: "Shopify",
    role: "Development & Improvements",
    projectType: "Shopify Bug Fixing & Improvements",
    contribution: "Shopify, Theme Development, Bug Fixing, Frontend Improvements",
    services: [
      "Shopify",
      "Theme Development",
      "Bug Fixing",
      "Frontend Improvements",
    ],
  },
  {
    title: "Aro Beauty",
    localizedTitle: {
      en: "Aro Beauty",
      ar: "أرو بيوتي",
    },
    description: "A Shopify beauty and hair-care store.",
    localizedDescription: {
      en: "A Shopify beauty and hair-care store.",
      ar: "متجر شوبيفاي متخصص في منتجات العناية والجمال والشعر.",
    },
    imageFile: "arobeauty-com.jpg",
    liveDemoUrl: "https://arobeauty.site/",
    category: "shopify",
    platform: "Shopify",
    localizedPlatformLabel: {
      en: "Shopify",
      ar: "شوبيفاي",
    },
    role: "Full Build",
    source: "CZ Pixel Project",
    inferMissingMetadata: false,
  },
  {
    title: "Safisra",
    localizedTitle: {
      en: "Safisra",
      ar: "صافيسرا",
    },
    description: "A Shopify store for modest fashion and lifestyle products.",
    localizedDescription: {
      en: "A Shopify store for modest fashion and lifestyle products.",
      ar: "متجر شوبيفاي للأزياء المحتشمة ومنتجات أسلوب الحياة.",
    },
    imageFile: "safisra.jpg",
    liveDemoUrl: "https://safisra.co.uk/",
    category: "shopify",
    platform: "Shopify",
    localizedPlatformLabel: {
      en: "Shopify",
      ar: "شوبيفاي",
    },
    inferMissingMetadata: false,
  },
  {
    title: "Homers EG",
    description: "A fashion storefront with a dark, product-led presentation, organized category browsing, and a focused mobile shopping flow.",
    imageFile: "homers-eg-com.png",
    liveDemoUrl: "https://homers-eg.com/",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "TheFit Wear",
    description: "A sportswear store with clear collection browsing, prominent product imagery, and responsive purchase journeys.",
    imageFile: "thefit-wear-com.png",
    liveDemoUrl: "https://thefit-wear.com",
    category: "development-improvements",
    platform: "Shopify",
  },
  {
    title: "Oree Fragrances",
    description: "A fragrance store organized around scent collections, premium product visuals, and straightforward product discovery.",
    imageFile: "oreefragrances-com.png",
    liveDemoUrl: "https://oreefragrances.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "Allure Jewellery EG",
    description: "A jewelry storefront that gives product photography room to lead while keeping collections and shopping actions easy to scan.",
    imageFile: "allurejewelleryeg-com.png",
    liveDemoUrl: "https://allurejewelleryeg.com",
    category: "development-improvements",
    platform: "Shopify",
  },
  {
    title: "Asrar EG",
    description: "An apparel storefront with clear promotional areas, accessible product categories, and consistent shopping content across devices.",
    imageFile: "asrar-eg-com.png",
    liveDemoUrl: "https://asrar-eg.com",
    category: "wordpress-woocommerce",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Ayah Official",
    description: "A women’s fashion store that balances campaign imagery with simple collection paths and mobile-friendly product presentation.",
    imageFile: "ayah-offical-com.png",
    liveDemoUrl: "https://ayah-offical.com",
    category: "development-improvements",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Ayn The Label",
    description: "A contemporary fashion storefront with editorial visuals, restrained typography, and a clean path from collection to product.",
    imageFile: "aynthelabel-com.png",
    liveDemoUrl: "https://aynthelabel.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "Bloom Care EG",
    description: "A beauty and personal-care store with organized product categories, offer visibility, and a comfortable mobile catalog experience.",
    imageFile: "bloomcareeg-com.png",
    liveDemoUrl: "https://bloomcareeg.com",
    category: "development-improvements",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Casa Tierra Home",
    description: "A home-decor storefront presenting furniture and accessories through warm imagery, clear collections, and responsive product pages.",
    imageFile: "casatierra-home-com.png",
    liveDemoUrl: "https://casatierra-home.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "Dicci Cairo",
    description: "A fashion retail site with bold merchandising areas, simple category discovery, and product cards designed for quick scanning.",
    imageFile: "dicci-cairo-com.png",
    liveDemoUrl: "https://dicci-cairo.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "El Ghonemy Coffee",
    description: "A coffee storefront that organizes blends and products clearly while supporting brand storytelling and mobile purchasing.",
    imageFile: "elghonemycoffee-com.png",
    liveDemoUrl: "https://elghonemycoffee.com",
    category: "wordpress-woocommerce",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Freya Boutiques",
    description: "A boutique fashion store with polished collection imagery, concise merchandising, and straightforward responsive shopping paths.",
    imageFile: "freyaboutiques-com.png",
    liveDemoUrl: "https://freyaboutiques.com",
    category: "development-improvements",
    platform: "Shopify",
  },
  {
    title: "Harmony Furnishing Home",
    description: "A furnishing store that presents room-focused collections, detailed product imagery, and an orderly responsive catalog.",
    imageFile: "harmonyfurnishinghome-com.png",
    liveDemoUrl: "https://harmonyfurnishinghome.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "Heelex Store",
    description: "A retail storefront with concise promotional content, organized categories, and practical shopping patterns for touch devices.",
    imageFile: "heelex-store.png",
    liveDemoUrl: "https://heelex.store",
    category: "wordpress-woocommerce",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Lahmawy",
    description: "A food e-commerce website with direct product categories, prominent ordering information, and responsive local-market presentation.",
    imageFile: "lahmawy-com.png",
    liveDemoUrl: "https://lahmawy.com",
    category: "wordpress-woocommerce",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "LM Gallery",
    description: "A design-led online shop with visual collection browsing, balanced product grids, and a clear interface across viewport sizes.",
    imageFile: "lm-gallery-com.png",
    liveDemoUrl: "https://lm-gallery.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "Nouri Chicken",
    description: "A food brand storefront that combines menu-style product browsing, clear offers, and accessible ordering content.",
    imageFile: "nouri-chicken-com.png",
    liveDemoUrl: "https://nouri-chicken.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "Olvya EG",
    description: "A lifestyle shop with a light product-first layout, well-spaced collection sections, and simple responsive browsing.",
    imageFile: "olvya-eg-com.png",
    liveDemoUrl: "https://olvya-eg.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "Piercing Jasmine",
    description: "A jewelry and piercing store with category-focused navigation, close-up product imagery, and compact mobile shopping flows.",
    imageFile: "piercingjasmine-com.png",
    liveDemoUrl: "https://piercingjasmine.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "Posh Cosmetics",
    description: "A cosmetics marketplace with prominent brand offers, scannable product groupings, and structured browsing for large catalogs.",
    imageFile: "posh-cosmetics-com.png",
    liveDemoUrl: "https://posh-cosmetics.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "Puffy & Fluffy",
    description: "A playful retail store with bright collection presentation, clear product cards, and an uncomplicated mobile experience.",
    imageFile: "puffyandfluffy-com.png",
    liveDemoUrl: "https://puffyandfluffy.com",
    category: "shopify",
    platform: "Shopify",
  },
  {
    title: "Retro Furniture",
    description: "A furniture catalog that uses room imagery, structured collections, and responsive product pages to present a wide range clearly.",
    imageFile: "retro-furniture-net.png",
    liveDemoUrl: "https://retro-furniture.net",
    category: "wordpress-woocommerce",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Saint Giza",
    description: "A streetwear storefront with bold campaign artwork, direct collection entry points, and a concise mobile shopping structure.",
    imageFile: "saintgiza-com.png",
    liveDemoUrl: "https://saintgiza.com",
    category: "development-improvements",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Simple By Dina Mostafa",
    description: "A fashion store built around understated styling, curated collections, and clear product presentation across devices.",
    imageFile: "simple-by-dinamostafa-com.png",
    liveDemoUrl: "https://simple-by-dinamostafa.com",
    category: "development-improvements",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Sora Beauty Store",
    description: "A beauty retailer with well-defined product categories, promotion areas, and mobile-friendly catalog navigation.",
    imageFile: "sorabeautystore-com.png",
    liveDemoUrl: "https://sorabeautystore.com",
    category: "wordpress-woocommerce",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Squeeze Korean Cosmetics",
    description: "A Korean beauty store with organized skincare categories, clear brand visuals, and touch-friendly product discovery.",
    imageFile: "squeezekoreancosmetics-com.png",
    liveDemoUrl: "https://squeezekoreancosmetics.com",
    category: "development-improvements",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Youurra",
    description: "A contemporary clothing store with bold campaign sections, accessible categories, and responsive product merchandising.",
    imageFile: "youurra-com.png",
    liveDemoUrl: "https://youurra.com",
    category: "wordpress-woocommerce",
    platform: "WordPress / WooCommerce",
  },
  {
    title: "Zadeen",
    description: "A modern WooCommerce fashion store developed with a clean shopping experience, responsive product presentation, and smooth navigation across desktop and mobile devices.",
    imageFile: "zaiden-com.png",
    liveDemoUrl: "https://zadeen.com/",
    category: "wordpress-woocommerce",
    platform: "WordPress / WooCommerce",
    projectType: "Fashion E-commerce Website",
  },
  {
    title: "Sevenske",
    description: "A responsive WooCommerce store for perfumes, fashion, shoes, and bags, built with clear category navigation, polished visual sections, and a mobile-friendly shopping experience.",
    imageFile: "sevenske-com.png",
    liveDemoUrl: "https://sevenske.com/",
    category: "wordpress-woocommerce",
    platform: "WordPress / WooCommerce",
    projectType: "Multi-category E-commerce Website",
  },
  {
    title: "SquaresDev",
    description: "A software company website with a clear service hierarchy, technical positioning, and responsive paths to key business content.",
    imageFile: "squaresdev-com.png",
    liveDemoUrl: "https://squaresdev.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Tactful AI",
    description: "A technology website presenting AI customer-experience products through structured content, product explanations, and clear calls to action.",
    imageFile: "tactful-ai.png",
    liveDemoUrl: "https://tactful.ai",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Debo Photography",
    description: "A photography portfolio with image-led case studies, restrained navigation, and a simple structure that keeps the work central.",
    imageFile: "debophotography-com.png",
    liveDemoUrl: "https://debophotography.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Eagle Architects",
    description: "An architecture portfolio with organized project content, spacious imagery, and a responsive structure for browsing selected work.",
    imageFile: "eagle-architectss-com.png",
    liveDemoUrl: "https://eagle-architectss.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Explore Cars Rental",
    description: "A vehicle-rental website with a scannable fleet presentation, service information, and direct enquiry paths across devices.",
    imageFile: "explorecarsrental-com.png",
    liveDemoUrl: "https://explorecarsrental.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Harmony By Aya",
    description: "A personal brand and service website with calm visual styling, organized offerings, and a readable responsive page flow.",
    imageFile: "harmonybyaya-com.png",
    liveDemoUrl: "https://harmonybyaya.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Hossam Antikka",
    description: "A creative portfolio that presents selected work and services through image-rich sections and straightforward navigation.",
    imageFile: "hossam-antikka-com.png",
    liveDemoUrl: "https://hossam-antikka.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "JD Express EG",
    description: "A logistics company website with clearly grouped shipping services, business information, and accessible contact routes.",
    imageFile: "jdexpress-eg-com.png",
    liveDemoUrl: "https://jdexpress-eg.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Loc & More",
    description: "A localization company website organizing language services, industries, and subject expertise into clear responsive sections.",
    imageFile: "locandmore-com.png",
    liveDemoUrl: "https://locandmore.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Loc & Play",
    description: "A gaming-localization website with specialized service content, focused industry messaging, and an energetic visual presentation.",
    imageFile: "locandplay-com.png",
    liveDemoUrl: "https://locandplay.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Palmeras Hotel",
    description: "A hospitality website presenting rooms, amenities, and destination content through inviting imagery and responsive information blocks.",
    imageFile: "palmeras-hotel-com.png",
    liveDemoUrl: "https://palmeras-hotel.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Tawasol 365",
    description: "A technology and marketing company website with structured solution areas, company information, and clear contact pathways.",
    imageFile: "tawasol365-com.png",
    liveDemoUrl: "https://tawasol365.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Trendscape Agency",
    description: "A marketing agency portfolio with distinctive brand typography, service positioning, and project-led visual storytelling.",
    imageFile: "trendscape-agency-com.png",
    liveDemoUrl: "https://trendscape-agency.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Trendscape Studio",
    description: "A creative studio site combining portfolio imagery, compact service content, and an editorial responsive layout.",
    imageFile: "trendscapestudio-com.png",
    liveDemoUrl: "https://trendscapestudio.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "Ventures Business Academy",
    description: "A business education website organizing programs, learning information, and academy content into clear responsive pages.",
    imageFile: "venturesbusinessacademy-com.png",
    liveDemoUrl: "https://venturesbusinessacademy.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
  {
    title: "VTR Fitout",
    description: "A fit-out company portfolio presenting services and completed spaces through strong project imagery and concise business content.",
    imageFile: "vtrfitout-com.png",
    liveDemoUrl: "https://vtrfitout.com",
    category: "portfolio",
    platform: "WordPress / WooCommerce",
    siteType: "Portfolio Website",
  },
];

const normalizedProjectTitles = new Set<string>();
const projectIds = new Set<string>();
const projectDomains = new Set<string>();

export const projects: Project[] = projectSeeds.map((projectSeed) => {
  const { imageFile, inferMissingMetadata = true, ...project } = projectSeed;
  const normalizedTitle = project.title.trim().toLocaleLowerCase("en");
  if (normalizedProjectTitles.has(normalizedTitle)) {
    throw new Error(`Duplicate project title: ${project.title}`);
  }
  normalizedProjectTitles.add(normalizedTitle);

  const destination = new URL(project.liveDemoUrl);
  const domain = destination.hostname.toLowerCase().replace(/^www\./, "");
  const id = project.id ?? domain.replace(/[^a-z0-9]+/g, "-");
  if (projectIds.has(id) || projectDomains.has(domain)) throw new Error(`Duplicate project destination: ${project.liveDemoUrl}`);
  projectIds.add(id);
  projectDomains.add(domain);

  const isImprovement = project.category === "development-improvements";
  const isPortfolio = project.category === "portfolio";

  return {
    ...project,
    id,
    image: imageFor(imageFile),
    siteType: project.siteType ?? (isPortfolio ? "Portfolio Website" : "Ecommerce"),
    role: project.role ?? (
      inferMissingMetadata
        ? isImprovement
          ? "Development & Improvements"
          : "Full Build"
        : undefined
    ),
    projectType: project.projectType ?? (
      inferMissingMetadata
        ? isPortfolio
          ? "Portfolio Website"
          : "E-commerce Website"
        : undefined
    ),
    contribution: project.contribution ?? (
      inferMissingMetadata
        ? isImprovement
          ? "Website Development, UI Improvements & Performance Enhancements"
          : "Full Website Development"
        : undefined
    ),
    source: project.source ?? (
      inferMissingMetadata
        ? czPixelProjects.has(project.title)
          ? "CZ Pixel Project"
          : directFreelanceProjects.has(project.title)
            ? "Direct Freelance Project"
            : tawasolProjects.has(project.title)
              ? "Built while working with Tawasol365"
              : "Built while working with Trendscape Agency"
        : undefined
    ),
  };
});
