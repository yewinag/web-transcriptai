# TranscriptAI — UI/UX Research and Visual Direction

**Status:** Research draft for Product Owner review. No implementation has started.
**Date of research:** 2026-12-07
**Author role:** Senior UI/UX Designer / Design Researcher
**Scope:** Research and recommendation only. No source, CSS, Tailwind, data or `DESIGN.md` changes were made.

---

## 1. Executive Summary

**What we looked at.** Four requested references (Descript, Notta, Glasp, Linear), two extra references that are closer to our product (Tactiq's YouTube transcript tool, and YouTubeToTranscript.com, which our `DESIGN.md` is based on), and our own homepage.

**What we found.**

1. **Our homepage works but looks like a template of its reference.** Yellow hero, centered logo with a hamburger, coral intro card and a dark strip all come from YouTubeToTranscript.com (`DESIGN.md` says so). The structure is sound; the visual identity is not yet ours.
2. **No competitor in this set uses green.** Notta is blue, Descript is maroon and red, Tactiq is purple, Linear is near-black with indigo, and the reference site is yellow. Green as the primary colour is a real differentiator, and your instinct is supported.
3. **Competitors sell with the product, not with lists.** Descript, Notta, Linear and Tactiq all show product UI or a step mock-up in or just below the hero. Our homepage shows none. Below the hero we have four long text blocks with coloured pill headings.
4. **The "small YouTube red accent" works only if it is tightly limited.** Pure YouTube red (`#FF0000`) on white is 4.0:1, so it fails AA for text. It also collides with the error colour, and red next to green is hard for some colour-blind users. Section 7 gives the rules.
5. **Our current hero has real contrast and clarity weaknesses.** The amber button against the yellow hero is 1.52:1, and the white input against yellow is 1.41:1 (WCAG asks 3:1 for the visible boundary of a control).
6. **`DESIGN.md` and `PRODUCT.md` disagree on the workspace.** `DESIGN.md` lists Study & Education tools (quizzes, flashcards) and Content Creation tools in the AI panel, while `PRODUCT.md` §7 and §9 call those future extensions. This must be settled before the workspace is built (Section 8).

**Recommendation.** **Direction A, "Evergreen" (green-first SaaS)**, with two borrowings:

- B's restraint in the workspace: neutral surfaces, hairline borders, almost no shadow.
- One idea from C, used only in the homepage hero mock-up: timestamp chips and a player-bar motif.

YouTube red stays below roughly 3% of any screen, appears only on video-related details, and is never used for status.

**Waiting on you:** a direction choice and six smaller decisions (Section 9.3, seven items in total). Nothing will be built until you decide.

---

## 2. Competitor and Inspiration Research

### 2.1 Method and limits (read this first)

- Each site was opened in headless Chrome at a 1440×900 desktop viewport on 2026-12-07. I took screenshots and read the **computed styles** (fonts, colours, radii, sizes) from the live pages. Page markup, copy and layouts below are observed, not inferred.
- Pages change. Treat figures as a dated snapshot. Competitor hex values are observed values, not their official brand guidelines.
- **Glasp could not be inspected visually.** `glasp.co` returned a Cloudflare "you have been blocked" page to the headless browser. I did not try to get around that block. For Glasp I used a text-only read of its public YouTube Summary page and its Chrome Web Store listing. Glasp therefore informs our **information architecture only**; it says nothing about colour or typography.
- Search results (WebSearch) were used only to find URLs. Third-party "design system" write-ups of Linear that turned up conflict with each other on its font, so I did not rely on them.
- Competitor screenshots are third-party material. They were **not** added to the repository. They are described in words, with links. I can save them outside the repo if you want them.

### 2.2 Descript

Sources: <https://www.descript.com/> · <https://www.descript.com/transcription>

| Aspect | Observation |
|---|---|
| Navigation | A floating, rounded card on the dark hero. Left: logo, then Features, Underlord, Solutions, Resources, Pricing. Right: Contact sales, Sign in, and a filled **Sign up** button (`#772A4D`, 12px radius, 54px tall). Inline links on desktop. |
| Hero | Dark maroon section (`#390A1A`). Small uppercase **red eyebrow** ("AI VIDEO EDITOR", `#F73B3B`, wide letter-spacing), then a very large centered serif headline, a two-line subtitle and one CTA. |
| Primary CTA | "Get started for free": solid red `#F73B3B`, 12px radius, 56px tall, 16px text. One CTA only. |
| Features | The hero ends in a layered product mock-up: a document-style transcript editor and an "Underlord" AI chat card overlapping it. Below: testimonial cards, then a tabbed "whole workflow" carousel (Record, Edit, Refine, Share, Multiply) and an "AI tools" carousel, each pairing short text with a product image. |
| Typography | Serif display face for headlines (`gamuthDisplay`; on `/transcription` the H1 is 72px, line-height 1.1, weight 600). Sans (`booton`) for body, 16px, text `#1A1A1A`. |
| Colour system | Alternating bands: maroon `#390A1A`, near-black maroon (`#190308`, `#180101`), cream-pink `#FFF7FA`. One hot accent (red). Page is about 9,700px tall. |
| Cards | Soft dark-on-dark cards inside bands. Light cards for product windows. |
| Workspace | The mock-up shows the pattern: **a document-like transcript** with generous line spacing, a video preview, and an **AI side panel**. This is the closest match to our future workspace. |

**What to learn:** one strong CTA, a real product visual, text that reads like a document. **What not to copy:** the dark maroon and serif display are Descript's identity; they would not suit a utility tool.

### 2.3 Notta

Sources: <https://www.notta.ai/en>

| Aspect | Observation |
|---|---|
| Navigation | A dismissible announcement bar above a 65px white header. Logo, then Features, Apps & Integrations, Built for, Pricing, Shop Device; right side: language selector, Log in, and a filled **Start for Free** button (`#3164FF`, 8px radius). |
| Hero | Left-aligned. H1 at 46px, Inter 600, with the key words in brand blue (`#2571FF`). A paragraph, then a pill CTA. A stats row follows (users, languages, supported meeting tools). Right: a soft pale-blue card holding a phone and video-call image. |
| Primary CTA | "Try Notta Free": pill (999px radius), `#0057E9`, 58px tall, with an arrow-in-a-circle icon. |
| Features | Centered H2 with blue emphasis words, then pastel-gradient feature panels containing product UI. Tabs switch scenarios (Bot-free calls, Meeting bot, Phone calls, In-person). A timeline element is used for a "day in the life" story. Some lower sections were still loading when captured, so I did not describe them. |
| Typography | Inter for headings, a second family (`LINESeedJPStd`) for body at 14px. Tight negative letter-spacing on the H1. |
| Colour system | White base, one saturated blue, soft pastel backgrounds. |
| Transcript presentation | The product mock shows a card with a title, a "Transcript" tab, speaker avatars with names, small **timestamps** to the left, paragraph text, and a **real-time translation toggle**. |
| Anti-pattern seen | A full-screen sales pop-up covered the hero on first load. We should have no interstitials on the homepage. |

**What to learn:** timestamps in a quiet left column, a translation toggle, one saturated brand colour on white, pill CTA. **Caution:** speaker labels do not apply; YouTube captions have no speakers.

### 2.4 Glasp (secondary sources only)

Sources: <https://glasp.co/youtube-summary> (text read) · [Chrome Web Store listing](https://chromewebstore.google.com/detail/chatgpt-for-chrome-youtube/cdjifpfganmhoojfclednjdnnpooaojb) · <https://glasp.co/> (blocked; not read)

| Aspect | Observation (from the text of the listing and page) |
|---|---|
| Product shape | A browser extension that puts a **side panel with tabs "Transcript", "Summary" and "Chat"** next to the YouTube video. The website page offers a paste-link box with input tabs (YouTube Video, YouTube Channel, Local Audio) and "Add to Chrome" as the primary CTA. |
| Transcript controls | Click a timestamp to jump; switch caption language; copy; download as `.txt`, `.md` or `.srt`. |
| Summary | Key points with timestamps, copy, export to Notion or Obsidian, selectable output language (50+ stated). |
| Page structure | Input, short explanation, demo video, "three steps", feature list, testimonials, comparison links, FAQ and a closing CTA ("Watch less. Learn more."). |
| Visual style | **Not observed.** The text read has no CSS, and the home page was blocked. |

**What to learn:** the **tabbed panel (Transcript / Summary / Chat)** is a proven pattern for exactly our content, and "timestamps in the summary" is a useful detail. The page also shows how plan limits can crowd a free tool's messaging; we have no billing in staging, so avoid copying that.

### 2.5 Linear

Sources: <https://linear.app/> · design tokens read from the page's own CSS variables

| Aspect | Observation |
|---|---|
| Navigation | A 73px transparent header with a hairline bottom border. Small (13px) muted links: Product, Resources, Customers, Pricing, Now, Contact; then Log in and a light **pill Sign up** button (`#E5E5E6`, dark text). A "Skip to content" link is present in the page markup (indigo `#5E6AD2`); I saw it in the DOM but did not test how it appears on keyboard focus. |
| Hero | Dark (`#08090A`), **left-aligned** 64px headline (weight 510, tight tracking, line-height 1.0), one quiet subtitle line, then a large **real product screenshot** in a bordered frame as the hero visual. |
| Primary CTA | Deliberately small. The page is confident enough to let the product do the selling. |
| Features | Three-up statements with **thin-line isometric illustrations** labelled like figures ("FIG 0.1"). Then alternating text/product-screenshot sections ("Intake and integrations"). |
| Typography | Inter Variable, weights around 510 rather than 400/700. A published type scale in CSS variables: 17px, 15px (body), 14px, 13px, 12px, 10px; line-height 1.6 for reading text; slightly negative tracking. Berkeley Mono for code. |
| Colour system | Almost monochrome. Semantic colours exist as tokens (indigo `#5E6AD2`, green `#27A644`, red `#EB5757`, orange `#FC7840`, yellow `#F0BF00`, blue `#4EA7FC`, teal `#00B8CC`) but are used sparingly. Indigo is also the focus-ring colour. |
| Cards | 1px border at 8% white, **9px radius**, surface `#0F1011` vs page `#08090A`. Structure comes from borders, not shadows. |
| Workspace | The hero screenshot shows the density model: left sidebar, a main reading column, an AI side panel with small type, hairline separators. |

**What to learn:** restraint, hairline borders, a documented type scale, and showing the product. This is the model for the **workspace**, less so for a landing page.

### 2.6 Tactiq (extra: closest "paste a YouTube link" competitor)

Source: <https://tactiq.io/tools/youtube-transcript>

| Aspect | Observation |
|---|---|
| Header | A minimal 80px header: logo left, one link right. No menu. |
| Hero | Dark violet (`#1C172E`), centered 72px H1 (Figtree 500, tracking −0.025em). **Key words in a pink-to-purple gradient.** Directly under it: a pill URL input (48px, 2px brand-colour border) and a pill button "Get Video Transcript". Reassurance line: "Quick and simple. No catch." Page description says no sign-up is needed. |
| Features | "How to get the transcript of a YouTube video": numbered **step cards with small mock-ups** (Copy the URL, Paste the URL, …). Section heading in a serif (Newsreader). |
| Tokens (from CSS variables) | brand `#5B53FE`, brand hover `#4F46E5`, brand tint `#EBEAFB`, background `#FAF9F5`, surface `#F3F1E9`, border `#1414131A`. |

**What to learn:** for a one-job tool, the input *is* the hero; steps with mock-ups explain the flow better than text lists. The pill-input-plus-button pairing is easy to read as one control.

### 2.7 YouTubeToTranscript.com (the reference behind our `DESIGN.md`)

Source: <https://youtubetotranscript.com/>

| Aspect | Observation |
|---|---|
| Header | 64px white: hamburger left, logo centered, profile icon right (even on desktop). |
| Hero | Flat yellow, 48px bold H1, input and amber button (8px radius, 48px tall), "OR" divider, "Add to Chrome" button, three icon + text highlights, then a dark navy strip. |
| Below the fold | A single 544px column starting with a coral rounded card, then coloured pill headings. |
| Typography | System UI sans. No custom brand font. |

**Observation:** our homepage mirrors this structure almost one-to-one. That was the brief, but it means a visitor who has seen both would read ours as a derivative.

### 2.8 Pattern summary

| Pattern | Descript | Notta | Linear | Tactiq | Glasp | Ours today |
|---|---|---|---|---|---|---|
| Inline desktop nav | Yes | Yes | Yes | Minimal | n/a | No (hamburger only) |
| Product visual in/near hero | Yes | Yes | Yes | Step mock-ups | n/a | **No** |
| One dominant CTA | Yes | Yes | Yes | Yes | Yes | Yes (disabled) |
| Section headings are the loudest type below hero | Yes | Yes | Yes | Yes | n/a | **No** (20px pills) |
| Single brand colour | Red on maroon | Blue | Indigo | Purple | n/a | Yellow + 6 pill hues |
| Skip link | not checked | not checked | **Yes** | not checked | n/a | **No** |
| Transcript presented as document with quiet timestamps | Yes | Yes | n/a | n/a | Yes | not built yet |
| Tabbed AI outputs | AI chat panel | Tabs | Agent panel | n/a | **Transcript/Summary/Chat** | not built yet |

---

## 3. Current Homepage Design Review

Reviewed from the implemented code, the design tokens, the `DESIGN.md` spec, and screenshots of the running page at 375, 768 and 1280px. Source files were not modified.

### 3.1 What to keep

- **Reading structure.** A 720px column for prose and the FAQ is comfortable to read.
- **Accessibility foundation.** Native modal `<dialog>` drawer with Escape and focus return, native `<details>` FAQ, labelled landmarks, hidden decorative icons, no duplicate IDs.
- **Content architecture.** All copy lives in `homepage.ts`; sections are small components.
- **Token architecture.** `@theme` tokens in `globals.css` can be re-pointed to a new palette without touching components.
- **Font setup.** Geist for Latin plus Pyidaungsu for Burmese, with the Myanmar range restriction and 1.8 line height.
- **Responsive behaviour.** Input and button stack on phones, feature row goes 2×2 then 4-up, no horizontal scroll.

### 3.2 Section-by-section findings

| Section | Finding | Severity |
|---|---|---|
| **Navbar** | Hamburger-only navigation on desktop hides four links that every competitor shows inline. The Sign In control is an icon with no visible text. No skip-to-content link. | Medium |
| **Hero** | Strong, simple structure. But the amber button on the yellow band is **1.52:1**, so the button's edge nearly disappears and the white input is **1.41:1** against yellow. The hero has no product visual, so it relies on text alone. The disabled button at 50% opacity reads as "broken" rather than "coming soon". | High |
| **Feature highlights** | Good content, but small 14px, 75%-opacity text on saturated yellow, and the white translucent icon circles are visually weak. | Low |
| **How It Works** | Clear, but the section is a plain list. A three-step flow is exactly what Tactiq shows as cards with mock-ups. Amber step circles are the only place that colour appears. | Medium |
| **Use Cases** | Four consecutive text blocks, each with a pill, a paragraph and a bullet list. Long on mobile, monotonous on desktop, and four different pill colours with no meaning. | High |
| **AI Features** | Same visual treatment as Use Cases, so it does not feel like a feature of the product. | Medium |
| **FAQ** | Accessible and clean. Its green pill is the only green on the page, so it looks accidental. | Low |
| **Footer** | Solid. `#0B0B19` navy is unrelated to the brand colour. | Low |

### 3.3 What feels inconsistent

1. **Six pill colours with no meaning.** Pink, purple, green, mint, coral and yellow are used for section headings in the order the data appears. Dark green carries white text and the rest carry dark text.
2. **Three accent families at once.** Yellow (hero), orange/amber (buttons, steps, bullets) and a rainbow of pills.
3. **Heading hierarchy inverted below the hero.** The H1 is 48px, but section headings (20px pills) are barely larger than body text. Competitors make section headings the second-loudest type on the page.
4. **Narrow column on a wide screen.** Everything after the hero lives in a 720px column, so a 1280px screen is mostly empty and lists dominate.
5. **Mixed corner treatments.** Pills (999px), 8px inputs, circles and square-ish FAQ rows share the page without a rule for which shape means what.

### 3.4 What would make it look more professional

- Show the product: a **non-functional workspace preview** built from skeleton bars and timestamp chips, so it needs **no invented copy**.
- Turn lists into **cards in grids** (use cases 2×2, steps 3-up) on a wider container, keeping 720px only for prose and FAQ.
- Make section headings large plain text; demote pills to small "eyebrow" labels in one colour.
- Use one brand colour, one neutral scale, and one set of semantic colours.
- Inline navigation on desktop, hamburger below ~1024px, visible "Sign in" text, and a skip link.
- Distinguish ourselves from the reference site (palette, hero shape, logo mark).

### 3.5 What to consider for the future workspace

- The workspace is a **dense, repeated-use** screen. It should be calmer and more neutral than the homepage. Design the tokens so the two share one palette but use it at different intensity (bold on marketing, quiet in product).
- The homepage must set the types that the workspace needs: tabs, segmented controls, chips, panels, toast, skeleton, empty/error states. Today only a button, input and pill exist.
- Burmese text appears in the workspace (translation, AI output language). Components must tolerate long Burmese strings and a 1.8 line height. Avoid uppercase tracking tricks and fixed-height rows.

---

## 4. Three Proposed Visual Directions

All three keep Geist for Latin text and Pyidaungsu for Burmese (no new dependency is needed). Hex values were checked for contrast (Section 6).

### 4.A Evergreen — Green-first SaaS

**Personality:** friendly, trustworthy, calm, productive. A learning tool that respects your time.

| Item | Specification |
|---|---|
| Palette | Primary `#15803D`, hover `#166534`, active `#14532D`. Tint `#F0FDF4`, tint-2 `#DCFCE7`, tint border `#BBF7D0`. Dark ink (footer) `#052E16`. Background `#FFFFFF`, surface `#F6F8F7`, border `#E2E8E5`, strong border `#7C8C85`. Text `#111827` / `#4B5563` / `#6B7280`. YouTube accent `#FF0000` (decor), `#CC0000` (text-safe). |
| Typography | Geist, headings 700 with −0.02em tracking, body 400. Optional alternative with a friendlier feel: Figtree (Tactiq uses it), only if the Burmese pairing is re-tested. |
| Buttons | Solid green, white text, 8px radius, 48px (hero) / 40px (default). Secondary: white with a 1px strong border. Hover darkens one step. |
| Backgrounds and surfaces | White page. Hero on the soft green tint `#F0FDF4`, not a saturated band. Cards on white with a border. Dark green footer. |
| Cards | White, 1px `#E2E8E5` border, 12px radius, 20–24px padding, no shadow; interactive cards gain a stronger border and a small shadow on hover. |
| Icons | lucide, 20px, 1.75 stroke, inside 40px **rounded-square** tint chips (`#DCFCE7`, icon `#166534`). |
| YouTube red | Small play-dot in the logo mark, and the video-related details on the workspace (open on YouTube, now-playing dot). |
| Advantages | Unique in the category. Green reads as "go / progress". Easy migration from today's tokens. Strong, comfortable contrast. Clearly distances us from the reference site. |
| Disadvantages | Green is also the usual "success" colour, so success and primary actions can look alike (mitigation in 4.4). Needs a distinctive hero visual to avoid looking generic. YouTube connection is subtle. |

### 4.B Graphite — Neutral AI productivity

**Personality:** precise, quiet, tool-like. Closest to Linear and Notion.

| Item | Specification |
|---|---|
| Palette | Background `#FAFAF9`, cards `#FFFFFF`, text `#1C1917` / `#57534E`, border `#E7E5E4`, strong border `#78716C`. Green `#15803D` only on primary buttons, links, focus rings and the active tab. YouTube red `#FF0000` only in a small "YouTube" source chip. |
| Typography | Geist at 500/600 (Linear uses ~510), tracking −0.01em to −0.02em, **Geist Mono** with tabular numerals for timestamps. |
| Buttons | Primary green (small footprint), secondary graphite `#1C1917` with white text, ghost for tertiary. 6–8px radius, 36–40px tall. |
| Backgrounds and surfaces | Warm neutral page, white cards, hairline borders, **no shadows**. |
| Cards | 1px border, 8px radius, 16px padding. |
| Icons | lucide, 16–18px, monochrome graphite, no chips. |
| Advantages | Lowest visual risk. Best for dense workspace screens. Contrast is easy. Ages well. |
| Disadvantages | Least memorable. Green is under-expressed for a Product Owner who likes green. The homepage can feel sterile and generic ("AI productivity" is a crowded look). |

### 4.C Signal — Modern video intelligence

**Personality:** bold, cinematic, modern. Video and AI at the centre.

| Item | Specification |
|---|---|
| Palette | Dark hero and optional dark workspace: background `#0B1210`, surface `#121C18`, border `#24332C`, text `#F4F7F5`, muted `#9CA8A2`. Bright green `#22C55E` (buttons, with dark text `#052E16`) and `#4ADE80` (text on dark). Live/play red `#FF4D4D`. Light sections below the hero for reading. |
| Typography | Geist at 700–800 for the hero, **Geist Mono** for timestamps and numbers. |
| Buttons | Bright green with dark text, 12px radius, 48–52px tall; ghost buttons with a green outline. |
| Backgrounds and surfaces | Dark hero with a **player-frame mock-up**, a timeline/scrubber line, and one soft green glow. Alternating dark and light bands (as Descript does). |
| Cards | 12–16px radius; on dark, cards need a visibly lighter border (about 2:1 or better) to be seen. |
| Icons | lucide with a green stroke, inside circles; red play glyph for video items. |
| Advantages | Strongest identity. Immediately says "video". The hero mock-up sells the value. |
| Disadvantages | A dark theme means a full dual-theme token system. Largest build effort (mock-ups, glow, dark workspace). Bright green and bright red on dark are visually loud, and the pair is hardest for red/green colour-blind users. Burmese strokes on dark need heavier weight to stay legible. Card edges on dark are weak unless borders are strengthened (our `#24332C` is only 1.43:1 against the page). |

### 4.4 Handling the "green success" collision (applies to A and B)

When green is the primary colour, "success" messages look like primary actions. Rule: **success is always an icon plus text inside a tinted banner, never a button**, and uses a slightly bluer green (`#047857`) than the primary.

---

## 5. Colour Palette Comparison

| Role | A — Evergreen | B — Graphite | C — Signal |
|---|---|---|---|
| Primary | `#15803D` | `#15803D` | `#22C55E` |
| Primary hover | `#166534` | `#166534` | `#4ADE80` |
| Primary foreground | `#FFFFFF` | `#FFFFFF` | `#052E16` |
| Page background | `#FFFFFF` | `#FAFAF9` | `#0B1210` (hero) / `#FFFFFF` (body) |
| Surface | `#F6F8F7` | `#FFFFFF` | `#121C18` |
| Tint | `#F0FDF4` | none | `#0F2A1D` |
| Border | `#E2E8E5` | `#E7E5E4` | `#24332C` |
| Strong border | `#7C8C85` | `#78716C` | `#3A4F45` |
| Text primary | `#111827` | `#1C1917` | `#F4F7F5` |
| Text secondary | `#4B5563` | `#57534E` | `#9CA8A2` |
| Success | `#047857` | `#047857` | `#34D399` |
| Warning | `#B45309` | `#B45309` | `#FBBF24` |
| Error | `#B91C1C` | `#B91C1C` | `#F87171` |
| YouTube accent | `#FF0000` / `#CC0000` | `#FF0000` | `#FF4D4D` |
| Footer | `#052E16` | `#1C1917` | `#0B1210` |
| Share of green on a typical screen | high | low | high (on dark) |
| Share of red | very low | minimal | low, on live/play only |

(C's tint, success, warning and error values are proposals and were not contrast-tested; the others were.)

---

## 6. Accessibility Considerations

### 6.1 Measured contrast (WCAG 2.x; ratios computed from the hex values)

**Current homepage**

| Pair | Ratio | Needs | Result |
|---|---|---|---|
| Amber button `#F59E0B` vs yellow hero `#FFD600` (boundary) | **1.52** | 3:1 | Fail |
| White input vs yellow hero (boundary) | **1.41** | 3:1 | Fail (a visible border or shadow is needed) |
| Charcoal text `#1F2937` on amber button | 6.83 | 4.5:1 | Pass |
| Charcoal text on coral pill `#F87171` | 5.31 | 4.5:1 | Pass |

The disabled button is exempt from WCAG contrast rules, but its 50% opacity still reads as "broken".

**Recommended palette (Direction A)**

| Pair | Ratio | Needs | Result |
|---|---|---|---|
| White on primary `#15803D` | 5.02 | 4.5:1 | Pass |
| White on primary hover `#166534` | 7.13 | 4.5:1 | Pass |
| Primary `#15803D` as text/link on white | 5.02 | 4.5:1 | Pass |
| Primary as text on tint `#F0FDF4` | 4.79 | 4.5:1 | Pass (tight) |
| Text primary `#111827` on white | 17.74 | 4.5:1 | Pass |
| Text secondary `#4B5563` on white / on surface `#F6F8F7` | 7.56 / 7.09 | 4.5:1 | Pass |
| Text muted `#6B7280` on white / on surface | 4.83 / 4.53 | 4.5:1 | Pass, but keep to ≥14px and secondary content |
| Strong border `#7C8C85` on white (input edge) | 3.53 | 3:1 | Pass |
| Default border `#E2E8E5` on white | 1.24 | decorative | OK only where it is not the sole boundary |
| Success `#047857` on white / on `#ECFDF5` | 5.48 / 5.21 | 4.5:1 | Pass |
| Warning `#B45309` on white / on `#FFFBEB` | 5.02 / 4.84 | 4.5:1 | Pass |
| Error `#B91C1C` on white / on `#FEF2F2` | 6.47 / 5.91 | 4.5:1 | Pass |
| Timestamp chip: `#166534` on `#DCFCE7` | 6.49 | 4.5:1 | Pass (`#15803D` is 4.57, also passes) |
| Focus ring `#15803D` vs white / vs tint | 5.02 / 4.79 | 3:1 | Pass |
| Footer text `#D1D5DB` / `#9CA3AF` on `#052E16` | 10.12 / 5.87 | 4.5:1 | Pass |
| Accent `#22C55E` on white | 2.28 | n/a | **Decorative only; never text** |

**YouTube red**

| Pair | Ratio | Result |
|---|---|---|
| `#FF0000` on white (as graphic) | 4.00 | Passes the 3:1 graphic rule; **fails 4.5:1 for text** |
| White text on `#FF0000` | 4.00 | Fails for normal text (large bold text only) |
| `#CC0000` on white / white on `#CC0000` | 5.89 | Pass: use this for any red text or button |

**Direction C on dark:** `#F4F7F5` on `#0B1210` 17.57; `#4ADE80` on `#0B1210` 10.87; `#052E16` on `#22C55E` 6.54; muted `#9CA8A2` on `#0B1210` 7.70. Card edges: `#121C18` vs `#0B1210` is only 1.09, so borders must carry the separation (`#3A4F45` vs `#121C18` is 1.98, still weak: use it plus spacing).

### 6.2 Rules for the three colours

1. **Red + green:** never use red versus green as the only signal. Always add an icon or word. Do not place YouTube red directly beside the green primary button.
2. **Red ≠ error:** the error colour (`#B91C1C`, darker, always with an icon and message) must stay clearly different from the YouTube accent. The YouTube accent is never used for status, validation or destructive actions.
3. **Size limit:** red ≤ about 3% of a screen: small dots, a play glyph, a link icon.
4. **Brand use:** use the *colour* only. Do not use YouTube's logo or play-button mark. Our footer already says we are independent. **Check YouTube's brand guidelines before launch** (<https://www.youtube.com/howyoutubeworks/resources/brand-resources/>, not inspected in this research).

### 6.3 Other requirements to carry into implementation

- **Skip-to-content link** at the top of every page (Linear does this; we do not).
- **Focus visibility:** 2px primary ring with a 2px offset on every interactive element; keep it visible on the tinted hero.
- **Target size:** 40px minimum for buttons and tabs (44px on touch); mobile transcript lines must be easy to tap.
- **Motion:** keep transitions at ~200ms and respect `prefers-reduced-motion` (already done for the FAQ).
- **Burmese:** minimum 16px, line-height 1.8, avoid `letter-spacing` and uppercase on Burmese strings, test every new component with long Burmese labels and with mixed English/Burmese lines.
- **Colour vision:** test all three palettes with a deuteranopia/protanopia simulator before sign-off. I did not run one in this research.
- **Dark mode** is not part of this phase. Define tokens by role so a dark theme can be added later without renaming (Direction C would need it immediately).

---

## 7. Recommended Design Direction

### 7.1 Decision

**Direction A (Evergreen)** as the identity, executed with B's discipline, with one motif from C.

| Source | What we take |
|---|---|
| **A** | Green primary, tinted hero, rounded-square icon chips, dark green footer, friendly tone. |
| **B** | Neutral surfaces, hairline borders, almost no shadow, monospace tabular timestamps, tight spacing in the workspace. |
| **C** | Only the **timestamp chip + player-bar motif**, used in the hero mock-up and the workspace transcript. No dark theme, no glow. |

### 7.2 Why, and where I challenge the hypotheses

- **Green first: confirmed.** Nobody in the reference set uses it, it keeps contrast easy (5.02:1 with white at `#15803D`), and it separates us from the yellow reference site. **Caution:** the brighter `#16A34A`/`#22C55E` greens are *not* text-safe on white (3.3:1 and 2.3:1), so the primary must be the deeper `#15803D`.
- **YouTube red as a small accent: confirmed with limits.** It works as a *video* cue, not a status or brand colour. Use `#CC0000` where red is text or a button; `#FF0000` only in decoration.
- **White and neutral backgrounds: confirmed**, with a green-tinted hero instead of a saturated band, so the page stays calm and the hero input has a clear boundary.
- **Challenge: "professional but approachable" does not require gradients or dark mode.** Competitors that look premium (Linear, Descript) do it with typography, spacing and product imagery, not decoration. That is the investment worth making.
- **Challenge: the yellow brand colour should be retired.** Yellow plus green plus red reads as a traffic light or a pizza chain. Amber survives only as the warning colour.
- **Challenge: pill headings should not stay as the main section heading.** Use large plain headings, with a small single-colour eyebrow pill above.

### 7.3 Design system recommendation

**Token set (role-based; names are proposals)**

| Token | Value (Direction A) | Notes |
|---|---|---|
| `primary` | `#15803D` | Buttons, links, active states |
| `primary-hover` | `#166534` | |
| `primary-active` | `#14532D` | |
| `primary-foreground` | `#FFFFFF` | |
| `primary-subtle` | `#F0FDF4` / `#DCFCE7` | Hero tint, chips, active transcript line |
| `secondary` | `#F3F4F6` bg, `#111827` text | Neutral button |
| `accent` | `#22C55E` | Decorative fills only, never text |
| `background` | `#FFFFFF` | |
| `surface` | `#F6F8F7` | Panels, muted sections |
| `border` | `#E2E8E5` | Decorative dividers |
| `border-strong` | `#7C8C85` | Input boundaries (3.5:1) |
| `text-primary` | `#111827` | |
| `text-secondary` | `#4B5563` | |
| `text-muted` | `#6B7280` | ≥14px, secondary content only |
| `success` / subtle | `#047857` / `#ECFDF5` | Icon + text only |
| `warning` / subtle | `#B45309` / `#FFFBEB` | Reuses the existing amber line `#FDE68A` for borders |
| `error` / subtle | `#B91C1C` / `#FEF2F2` | |
| `youtube` | `#FF0000` | Decorative only |
| `youtube-text` | `#CC0000` | Red text or red buttons |
| `focus-ring` | `#15803D` | 2px, 2px offset |
| `footer` | `#052E16` | |

**Mapping from today's tokens (for a later migration, not applied now):** `brand #FFD600` and `accent #F59E0B`/`#EA580C` are retired; `ink #0B0B19` becomes `footer #052E16`; the six `pill-*` colours collapse to one eyebrow style; `cream` and `amber-line` become warning-subtle and its border; radii and widths stay (with the scale below).

**Border-radius scale**

| Token | Size | Use |
|---|---|---|
| `xs` | 4px | Keys, small chips |
| `sm` | 6px | Tags, timestamps |
| `md` | 8px | Buttons, inputs |
| `lg` | 12px | Cards, panels |
| `xl` | 16px | Large panels, hero mock frame |
| `2xl` | 24px | Hero visual container |
| `pill` | 999px | Badges, segmented controls |

(Consolidates today's 8/10/12/16/999; drop the 10px.)

**Spacing scale:** 4px base: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96. Section padding 64px (mobile) / 96px (desktop). Card padding 20–24px. Container 1120px for marketing grids, 720px for prose, 1280px for the workspace.

**Shadows:** structure comes from borders. `sm` `0 1px 2px rgb(16 24 20 / .06)` (buttons), `md` `0 4px 12px rgb(16 24 20 / .08)` (hover cards, popovers), `lg` `0 12px 32px rgb(16 24 20 / .12)` (drawer, dialogs, hero mock frame). No coloured glows.

**Typography scale (Geist; Burmese +0.2 line-height)**

| Step | Size / line-height | Use |
|---|---|---|
| Display | 60 / 1.05, 700, −0.02em | Hero H1 (desktop; 40 on phones) |
| H1 | 48 / 1.1 | Page titles |
| H2 | 36 / 1.15, 700 | Section headings |
| H3 | 24 / 1.25, 600 | Card and subsection titles |
| Lead | 20 / 1.5 | Hero subtitle |
| Body | 16 / 1.6 | Default |
| Small | 14 / 1.5 | Metadata, helper text |
| Caption | 12 / 1.4 | Chips, timestamps (monospace, tabular) |

**Button variants:** primary (solid green), secondary (neutral fill), outline (strong border), ghost, link; optional destructive in `error`. Sizes: sm 32px, md 40px, lg 48px. Disabled: neutral grey fill with grey text and a `not-allowed` cursor (not "faded primary"). Loading: spinner inside the button, label kept.

**Inputs:** 48px (hero) / 40px (default), 8px radius, 1px `border-strong`, white fill, placeholder `text-muted`, focus = 2px primary ring, error = `error` border + icon + message below, never colour alone.

**Cards:** see Direction A; one shape for content cards, one for interactive cards (hover border + `sm` shadow), one for the hero mock frame (`xl` radius, `lg` shadow).

**Homepage structure after re-skin (indicative, not built)**

1. Inline nav (hamburger below 1024px), visible "Sign in", skip link.
2. Hero on `#F0FDF4`: eyebrow, H1 (one key phrase in green), subtitle, URL input + button (input with a strong border), supporting line, **skeleton workspace mock-up**.
3. Features as a 4-up icon-chip grid.
4. How It Works as three step cards.
5. Use Cases as a 2×2 card grid (title, description, 4 bullets).
6. AI Features as a 2×2 card grid.
7. FAQ in the 720px column.
8. Dark green footer.

All copy continues to come from `homepage.ts`. The skeleton mock-up uses grey bars and timestamp chips (numbers only), so no new marketing copy is needed.

---

## 8. Future Workspace Layout Recommendation

### 8.1 Conflict to resolve first

`DESIGN.md` (result workspace §D) lists **Study & Education** (quizzes, flashcards, study guide), **Content Creation** (threads, blog posts, scripts) and **Specialized** (Q&A) in an accordion catalog. `PRODUCT.md` §7 limits the MVP to: transcript, timestamp navigation, copy, translation, AI summary, key insights, clean transcript, structured notes. It names quizzes, flashcards and interactive Q&A as **future extensions**. I recommend the workspace follow `PRODUCT.md` for the MVP and leave room for more outputs later.

### 8.2 Principles

1. **Understand first.** The summary must be visible without scrolling or clicking (matches `DESIGN.md`).
2. **Video stays in view** while reading the transcript.
3. **One panel per job.** Transcript is for reading and navigating; the AI panel is for understanding. They scroll independently.
4. **Calm surface, one colour.** White and `surface` panels, hairline borders, green only for actions and the active line.
5. **Every state is designed:** loading, empty, error (no captions), partial (translation or AI still generating).

### 8.3 Desktop (≥1024px)

```
┌────────────────────────────────────────────────────────────────────────┐
│ Navbar                                                                 │
├────────────────────────────────────────────────────────────────────────┤
│ Compact URL bar (tint band): [ Paste YouTube URL…        ] [ Get … ]   │
├────────────────────────────────────────────────────────────────────────┤
│ Video title (H1, 24–28px)          Channel · Open on YouTube ↗         │
├───────────────────────────────┬────────────────────────────────────────┤
│ LEFT  (≈ 45%, sticky)         │ RIGHT (≈ 55%)                          │
│ ┌───────────────────────────┐ │ ┌────────────────────────────────────┐ │
│ │  Video player (16:9)      │ │ │ [Summary] [Key Insights] [Notes]   │ │
│ └───────────────────────────┘ │ │ Output language: [English ▾]       │ │
│ ┌───────────────────────────┐ │ │ ────────────────────────────────── │ │
│ │ Transcript   [Original|မြန်မာ]│ │ Summary text (auto-generated)     │ │
│ │ ⌕ Search  ⏱ Timestamps  Copy│ │ │ • key points with timestamps     │ │
│ │ 00:12  line of text…       │ │ │ …                                  │ │
│ │ 00:19  ▌active line        │ │ │ [Copy]                             │ │
│ │ (own scroll area)          │ │ └────────────────────────────────────┘ │
│ └───────────────────────────┘ │                                        │
└───────────────────────────────┴────────────────────────────────────────┘
```

- **Left column:** video player is `position: sticky` under the navbar. The transcript card sits beneath it and scrolls on its own, so the video never leaves the screen. This replaces the "pin" toggle in `DESIGN.md` and removes one control. *(Needs your approval; it changes the spec.)*
- **Transcript card:**
  - Header: title, **segmented control Original | မြန်မာ** (Burmese translation).
  - Toolbar: search-in-transcript, Timestamps on/off, Copy ("Copied" confirmation).
  - Lines: quiet monospace timestamp chips on the left, text on the right.
  - The **active line** follows playback with a `#F0FDF4` fill and a 3px green left bar. A "Follow playback" toggle appears if the user scrolls away.
  - Click a line or timestamp to seek and play.
- **Right column: tabs, not an accordion.** Tabs *Summary · Key Insights · Notes* (and *Clean Transcript* as a view of the transcript, per `PRODUCT.md` §7). The Summary generates automatically on load (as `DESIGN.md` asks); the others generate on first open. Each has Copy and the output-language selector.
- **Pattern evidence:** Glasp's Transcript/Summary/Chat tabs, Descript's document-plus-AI-panel, Linear's AI side panel.

### 8.4 Translation presentation

- **Default:** switch the transcript between Original and Burmese.
- **Later option:** a side-by-side or interleaved view (English line, Burmese line beneath) for learners.
- Burmese lines use Pyidaungsu at 16–17px, line-height 1.8; rows have no fixed heights so stacked Burmese glyphs are never clipped.
- Show clear status while translating ("Translating…" skeleton) and keep the original visible if translation fails.

### 8.5 Tablet (768–1023px)

Single column: video (sticky), tabs bar (Summary · Insights · Notes · Transcript), content below. Wider reading column (max 720px).

### 8.6 Mobile (<768px)

1. Compact URL bar (collapsible after first use).
2. Title and channel.
3. **Sticky video player** with a shrink-on-scroll mini state.
4. **Sticky tab bar:** Summary | Insights | Notes | Transcript (summary first, per `DESIGN.md`).
5. Tab content full width with 16px padding; tap targets ≥44px; Copy as a visible button, not an icon only.

### 8.7 States to design

| State | Treatment |
|---|---|
| Fetching transcript | Skeleton lines + "Fetching transcript…" with the player already loading |
| AI generating | Skeleton paragraph + status text; other tabs stay usable |
| No English captions | Calm panel with an icon and a clear message (per `CLAUDE.md`: return a clear error); no red error styling; offer to try another URL |
| Translation failed | Inline message; original transcript stays |
| Guest session / limit | Not designed yet; no billing in staging |

### 8.8 Visual hierarchy summary

1. Video + Summary (top, above the fold)
2. Transcript (left, scrolling)
3. Secondary AI outputs (tabs)
4. Utilities (search, copy, timestamps) in muted toolbars

YouTube red appears only on the "Open on YouTube" link icon and a small "now playing" dot.

---

## 9. Suggested Next Implementation Steps

### 9.1 Recommended sequence (after you select a direction)

| Step | Work | Notes |
|---|---|---|
| 1 | **Design tokens.** Replace the palette tokens in `globals.css` with the role-based set; add radius, shadow, type tokens. | One focused change; no component changes needed yet |
| 2 | **UI primitives.** `Button`, `Input`, `Badge` (replaces `PillHeading` colours), `Card`, `IconChip`, `Tabs`, `SegmentedControl`. | Build only what steps 3 and 6 need |
| 3 | **Homepage re-skin.** Inline nav, skip link, tinted hero, skeleton mock-up, card grids, section headings, footer colour. | No copy changes |
| 4 | **Accessibility pass.** Focus ring, input boundary contrast, colour-blind simulation, Burmese review on all new components. | Include a contrast check script |
| 5 | **Update `DESIGN.md`** with the approved tokens and any layout changes (needs your approval, since I was told not to touch it). | |
| 6 | **Workspace build** against Section 8, after the `DESIGN.md`/`PRODUCT.md` scope question is settled. | Separate task with its own plan |
| 7 | **Playwright tests** for the drawer, FAQ, tabs and keyboard flows. | Not installed yet, as agreed earlier |

### 9.2 What I would not do now

- No dark theme, no illustrations, no gradients or glows.
- No logo redesign beyond a wordmark proposal; we need a mark decision from you first.
- No new packages (Geist, Pyidaungsu and lucide are enough).

### 9.3 Decisions needed from the Product Owner

1. **Direction:** A (recommended), B, C, or a blend (and whether to accept the A+B+C-motif combination in 7.1).
2. **Yellow:** retire it as a brand colour? (recommended)
3. **Desktop navigation:** inline links on desktop and hamburger on mobile (recommended), or keep the hamburger everywhere as `DESIGN.md` specifies?
4. **Workspace scope:** follow `PRODUCT.md` (summary, insights, notes, clean transcript) for the MVP, and defer the Study/Content tools from `DESIGN.md`? (recommended)
5. **Sticky player instead of a pin toggle** in the workspace left column? (recommended)
6. **YouTube red:** approve the usage limits in 6.2, and confirm someone will check YouTube's brand guidelines before launch.
7. **Logo:** a text wordmark for now, or do you have a mark in mind?

---

## Appendix A — Evidence log

| Source | URL | How inspected | Captured |
|---|---|---|---|
| Descript home | <https://www.descript.com/> | Headless Chrome 1440px, screenshots, computed styles | Hero, nav, section backgrounds, product mock-up |
| Descript transcription | <https://www.descript.com/transcription> | Same | H1 type, CTA |
| Notta | <https://www.notta.ai/en> | Same (promo pop-up dismissed for segments) | Hero, nav, CTA, type; some lower sections still loading |
| Linear | <https://linear.app/> | Same + page CSS variables | Hero, nav, tokens, cards, type scale |
| Tactiq | <https://tactiq.io/tools/youtube-transcript> | Same + page CSS variables | Hero, input, step cards, tokens |
| YouTubeToTranscript | <https://youtubetotranscript.com/> | Same | Hero, header, CTA |
| Glasp | <https://glasp.co/youtube-summary>, [Web Store listing](https://chromewebstore.google.com/detail/chatgpt-for-chrome-youtube/cdjifpfganmhoojfclednjdnnpooaojb) | Text-only read; `glasp.co` home blocked (not worked around) | Features and layout wording only; no visual data |
| Our homepage | local build (`fe/src`) | Code review + screenshots at 375/768/1280px | All sections |
| Contrast | calculated from hex values using the WCAG 2.x formula | Script | Section 6 |

## Appendix B — Not verified

- Glasp's visual design (blocked).
- YouTube's current brand-guideline text (URL given, not read).
- Colour-blind simulation (recommended, not run).
- Direction C's tint, success, warning and error values (proposals, untested).
- Competitor lower-page sections that had not finished loading during capture.
