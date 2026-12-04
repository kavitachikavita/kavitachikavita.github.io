export type PostType = "kavita" | "blog" | "vlog";

export type PostCategory =
  | "प्रेम"
  | "निसर्ग"
  | "भावस्पर्शी"
  | "सण-उत्सव"
  | "सामाजिक"
  | "दैनंदिन व्लॉग";

export type VideoOrientation = "landscape" | "portrait";

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path: string): string {
  if (!path.startsWith("/") || !BASE_PATH) return path;
  return `${BASE_PATH}${path}`;
}

export const SITE_CONFIG = {
  name: "कविताची कविता",
  englishName: "Kavitachi_kavita",
  poetNameMr: "कविता शिंदे (मीरा)",
  poetNameEn: "Kavita Shinde (Meera)",
  tagline: "सहज सुचलं म्हणून.....✍️",
  englishTagline: "Because it just came to mind.....✍️",
  description:
    "कविताची कविता — कविता शिंदे यांच्या स्वतःच्या मराठी कविता, YouTube व Instagram काव्य-रील्स. सहज सुचलं म्हणून.....✍️",
  englishDescription:
    "Kavitachi_kavita — Original Marathi poetry, YouTube Shorts & Instagram Reels by Kavita Shinde.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://kavitachi-kavita.pages.dev",
  author: "कविता शिंदे (कविताची कविता)",
  contactEmail: "kavitapshinde24@gmail.com",
  locale: "mr_IN",
  social: {
    youtube: {
      label: "YouTube",
      handle: "@kavitachi_kavita",
      url: "https://www.youtube.com/@kavitachi_kavita",
    },
    instagram: {
      label: "Instagram",
      handle: "@kavitachi_kavita",
      url: "https://www.instagram.com/kavitachi_kavita/",
    },
    facebook: {
      label: "Facebook",
      handle: "कविताची कविता",
      url: "https://www.facebook.com/profile.php?id=61597281416045",
    },
  },
} as const;

export const POST_TYPE_META: Record<
  PostType,
  {
    label: string;
    englishLabel: string;
    pluralLabel: string;
    englishPluralLabel: string;
    description: string;
    englishDescription: string;
    href: string;
  }
> = {
  kavita: {
    label: "कविता",
    englishLabel: "Poem",
    pluralLabel: "कविता संग्रह",
    englishPluralLabel: "Poetry Collection",
    description: "मनाच्या तळाशी स्पर्श करणाऱ्या, सहज सुचलेल्या मराठी कविता.",
    englishDescription:
      "Heartfelt Marathi poems born from quiet moments and honest emotions.",
    href: "#blogs",
  },
  blog: {
    label: "ब्लॉग",
    englishLabel: "Blog",
    pluralLabel: "साहित्यिक ब्लॉग",
    englishPluralLabel: "Literary Blogs",
    description: "जगण्यातील छोटे प्रसंग, आठवणी आणि कवितेमागच्या गोष्टी.",
    englishDescription:
      "Everyday reflections, literary notes, and stories behind the poems.",
    href: "#blogs",
  },
  vlog: {
    label: "व्लॉग",
    englishLabel: "Vlog",
    pluralLabel: "दैनंदिन व्लॉग",
    englishPluralLabel: "Daily Vlogs",
    description: "शब्द आणि दृश्यांचा संगम — साधेपणाने टिपलेले दैनंदिन क्षण.",
    englishDescription:
      "Where words meet visuals — candid slices of everyday life and nature.",
    href: "#videos",
  },
};

export const CATEGORIES: PostCategory[] = [
  "भावस्पर्शी",
  "प्रेम",
  "निसर्ग",
  "सण-उत्सव",
  "सामाजिक",
  "दैनंदिन व्लॉग",
];

export const CATEGORY_LABELS_EN: Record<PostCategory, string> = {
  "भावस्पर्शी": "Heartfelt",
  "प्रेम": "Love",
  "निसर्ग": "Nature",
  "सण-उत्सव": "Festivals",
  "सामाजिक": "Social",
  "दैनंदिन व्लॉग": "Daily Vlog",
};

export const NAV_LINKS = [
  { label: "मुखपृष्ठ", englishLabel: "Home", href: "#home" },
  { label: "व्हिडिओ", englishLabel: "Videos", href: "#videos" },
  { label: "माझ्याविषयी", englishLabel: "About", href: "#about" },
  { label: "ब्लॉग", englishLabel: "Blogs", href: "#blogs" },
  { label: "संपर्क", englishLabel: "Contact", href: "#contact" },
] as const;
