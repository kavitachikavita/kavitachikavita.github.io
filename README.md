# कविताची कविता (Kavitachi Kavita)

**"सहज सुचलं म्हणून.....✍️"**

आई **कविता** हिने लिहिलेल्या मराठी कविता, तिच्या YouTube चॅनलवरील सादरीकरणे आणि निवडक ब्लॉग्ससाठी तयार केलेली शांत, मिनिमलिस्ट एक-पानी (Single-Page) वेबसाइट.

---

## रचना आणि विभाग (Page Structure)
1. **परिचय (About):** आई कविता हिची ओळख आणि सोशल मीडिया दुवे (YouTube, Instagram, ShareChat).
2. **YouTube व्हिडिओ:** `@kavitachi_kavita` चॅनलवरील ताजे व्हिडिओ बिल्ड-टाइम RSS फीड (`UCi1zaiFXNwl_slWRJSSHWCw`) मधून थेट प्ले करण्यायोग्य स्वरूपात.
3. **वाचनीय कविता (Kavita in Text Format):** सर्व कविता थेट वाचनीय स्वरूपात, विषय फिल्टर, शोध आणि कवितेसोबत व्हिडिओ पाहण्याच्या पर्यायासह.
4. **ब्लॉग (Blogs):** निवडक लेख व आठवणी.

---

## नवीन कविता किंवा ब्लॉग कसा जोडायचा?

`/content/posts/` फोल्डरमध्ये नवीन `.mdx` फाईल तयार करा:

```yaml
---
title: "कवितेचे शीर्षक"
titleEn: "Optional English Title"
slug: "kaviteche-shirshak"
date: "2026-12-01"
type: "kavita" # पर्याय: "kavita" | "blog"
category: "भावस्पर्शी" # पर्याय: "प्रेम" | "निसर्ग" | "भावस्पर्शी" | "सण-उत्सव" | "सामाजिक"
youtubeId: "Fgf6Lg3Uo-E" # ऐच्छिक (Optional YouTube Video ID)
videoOrientation: "portrait" # "landscape" (16:9) किंवा "portrait" (9:16)
excerpt: "कवितेचा संक्षिप्त परिचय..."
excerptEn: "Optional English summary..."
authorNote: "लेखिकेचे मनोगत..."
authorNoteEn: "Optional English author note..."
---

येथे तुमची कविता किंवा लेख लिहा...
```

---

## लोकल डेव्हलपमेंट आणि मोफत डिप्लॉयमेंट

```bash
npm install
npm run dev
```

प्रॉडक्शन स्टॅटिक बिल्ड (`out/`):

```bash
npm run build
```

- **Cloudflare Pages:** Build command `npm run build`, Output directory `out`
- **Vercel:** रिपॉझिटरी इम्पोर्ट करा; स्टॅटिक `out/` आपोआप डिप्लॉय होईल.
