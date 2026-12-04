# कविताची कविता (Kavitachi Kavita) — Next Session Roadmap

This document captures the current state of the website and ready-to-implement enhancements for future sessions.

---

## Current Project Snapshot

- **Project Path:** `/Users/manjire/.gemini/antigravity/scratch/kavitachi-kavita`
- **Stack:** Next.js `16.4.6` (App Router, `output: "export"`, static `out/`), TypeScript, Tailwind CSS v4, local MDX (`gray-matter` + `next-mdx-remote/rsc`), `lucide-react`
- **Design System (`heydamir/unslop` + Impeccable style):**
  - Warm paper palette (`#FAF8F5` background, `#FFFFFF` reading cards, `#F3EFE8` callouts, `#1F2937` primary ink, `#4B5563` secondary, `#6B7280` muted, `#C2410C` single terracotta accent, hairline borders `rgba(31, 41, 55, 0.09)`)
  - Fonts: `Noto Serif Devanagari` (headings & poem stanzas, `line-height: 2.05`), `Noto Sans Devanagari` + `Inter` (UI & prose)
  - No gradients, glows, bouncing hover animations, or emoji UI chrome
- **Single-Page Structure (`src/components/EditorialSinglePage.tsx`):**
  1. **About (`#about`):** Intro for Mom (**कविता / Kavita**), `"सहज सुचलं म्हणून.....✍️"`, and links to YouTube (`@kavitachi_kavita`), Instagram (`@kavitachi_kavita`), and ShareChat (`@kavitachi_kavita`)
  2. **YouTube Videos (`#youtube`):** Dedicated section fed by `@kavitachi_kavita` public YouTube RSS (`UCi1zaiFXNwl_slWRJSSHWCw` in `src/lib/social-feeds.ts`) with inline playback
  3. **Kavita in Text Format (`#kavita`):** Full readable MDX poems (`content/posts/*.mdx`) with category filters, search, quick jump index, `"लेखिकेचे मनोगत"`, WhatsApp/link sharing, and optional `"व्हिडिओ पहा"` inline video toggle
  4. **Blogs (`#blogs`):** Dedicated section for written essays (`type: "blog"`)
- **Bilingual Switcher:** Top-header `मराठी | EN` toggle (`src/components/LanguageProvider.tsx` + `src/components/LanguageToggle.tsx`)

### Useful Commands
```bash
export PATH="$HOME/.local/node/bin:$PATH"
npm run dev                  # Local Next.js dev server (port 3000)
npx tsc --noEmit && npm run lint && npm run build   # Typecheck, lint, static export to out/
python3 -m http.server 3456 --directory out         # Preview static build on port 3456
```

---

## Planned Enhancements (Ready to Implement)

### 1. Pair Mom's 3 Existing YouTube Poems with Full Text Lyrics
- **Goal:** Replace or supplement the sample poems in `/content/posts/` with the real Marathi lyrics for Mom's 3 published YouTube Shorts:
  - `BccJcGk2puI` — *बाबांच्या आठवणी…*
  - `Fgf6Lg3Uo-E` — *दिवाळी फराळाची गंमतशीर कविता*
  - `NKLlYISDR5s` — *आईसाठी शब्दही अपुरे पडतात…*
- **Implementation Notes:**
  - Create or update `.mdx` files in `/content/posts/` (`type: "kavita"`) with `youtubeId` and `videoOrientation: "portrait"`.
  - Add optional `titleEn`, `excerptEn`, and `authorNoteEn` frontmatter fields so the `EN` switcher stays complete.

### 2. Add Mom's Portrait Photo in the About Section (`#about`)
- **Goal:** Display a warm, clean portrait photo of Mom next to her bio in `#about`.
- **Implementation Notes:**
  - Place the optimized photo at `public/images/kavita.jpg` (or `.webp`).
  - Update `#about` in `src/components/EditorialSinglePage.tsx` to a balanced 2-column layout (bio on the left, subtle `rounded-xl border border-[#1F2937]/10` portrait on the right; keep `unslop` rules: no colored shadow or hard-edged mismatch).

### 3. One-Click "Copy Poem Text" & Shareable WhatsApp Status Card
- **Goal:** Let Marathi readers copy an entire poem's stanzas (with attribution `"— कविताची कविता"`) or generate/download a clean paper-styled PNG quote card for WhatsApp Status / Instagram Stories.
- **Implementation Notes:**
  - Extend `src/components/ShareActions.tsx` with a `"कविता कॉपी करा"` / `"Copy poem"` button using raw poem text passed from `EditorialSinglePage.tsx`.
  - Optionally add a client-side HTML Canvas renderer matching `#FAF8F5` + `Noto Serif Devanagari` + `#C2410C` accent to export a `1080×1920` story image cleanly with zero backend dependencies.

### 4. Optional Audio Recitation Player (`.mp3` / `.m4a`) for Poems Without Video
- **Goal:** Allow Mom to share audio-only recitations of poems that don't have a YouTube video yet.
- **Implementation Notes:**
  - Add optional `audioFile?: string` field to `PostFrontmatter` in `src/lib/posts.ts` (pointing to files in `public/audio/`).
  - Render a minimal, hairline-bordered custom audio player (`play/pause`, progress bar, duration) inside `KavitaTextArticle` in `src/components/EditorialSinglePage.tsx`.

### 5. Reader Appreciation / Guestbook Link (Zero-Database)
- **Goal:** Give readers a simple way to send Mom feedback or appreciation messages without adding a backend database.
- **Implementation Notes:**
  - Either embed a clean Google Form / Formspree contact drawer or add a `"अभिप्राय पाठवा"` (`Send a note`) link in `#about` and the footer.

### 6. Pending Config Placeholders to Finalize Before Launch
- Update `SITE_CONFIG.social.sharechat.url` in `src/lib/site.ts` with the exact ShareChat profile URL if different from `https://sharechat.com/profile/kavitachi_kavita`.
- Set `NEXT_PUBLIC_SITE_URL` in Vercel or Cloudflare Pages environment variables to your final custom domain for `sitemap.xml` and OpenGraph canonical metadata.

---

## Prompt for Your Next Session

> Read `NEXT_STEPS.md` in `/Users/manjire/.gemini/antigravity/scratch/kavitachi-kavita` and implement items **#2** and **#3** (or whichever numbers you want), keeping the `heydamir/unslop` design rules and single-page layout intact, then run `npx tsc --noEmit && npm run lint && npm run build` and verify in the browser.
