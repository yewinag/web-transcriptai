# Frontend UI/UX Specification: Homepage

**Reference Design:** `YouTubeToTranscript.com` (see attached reference screenshots)\
&#x20;**Product Goal:** Allow users to paste a YouTube video link to extract the full transcript and generate an instant AI summary so they can understand long videos without watching the entire thing.

## 1. Visual Style & Design System

- **Overall Vibe:** Clean, single-column editorial/landing page layout with a bright, energetic hero section and high-contrast, pill-shaped section headers.
- **Color Palette:**&#x20;
  - **Hero Background:** Vibrant green (`#22C55E`, the brand color token) with dark charcoal text (`#1F2937`) for maximum readability. *(Note: Developer may adapt primary brand color to match our final logo, keeping the high-contrast structure).*
  - **Page Body Background:** Pure white (`#FFFFFF`).
  - **Section Header Badges:** Colorful rounded pill badges (e.g., coral red, purple, mint green, soft yellow) to visually separate content blocks without heavy borders.
  - **Announcement Bar & Footer:** Deep navy/black (`#0B0B19`) with white text.
- **Typography & Layout:**&#x20;
  - **Hero Area:** Full-width container with centered content.
  - **Below-the-Fold Content:** Single-column, centered narrow reading container (`max-width: 680px` – `720px`) with generous white space on left and right margins.

## 2. Section-by-Section Layout & Components

### A. Top Navigation Bar (`height: 60px`, White Background)

- **Left:** Hamburger menu icon (`☰`) — opens a slide-out navigation drawer (Home, AI Summarizer, Pricing/FAQ, Contact).
- **Center:** Brand Logo + Website Name.
- **Right:** User Profile / Login icon (`👤`).

### B. Hero Section (Full-Width Colored Banner)

- **Top Hint Pill (Optional):** Subtle rounded badge showing keyboard shortcut (`Cmd/Ctrl + D` to Bookmark us!).
- **Main Headline (H1):**`H1` Bold, centered title — e.g., *"YouTube Transcript & AI Summary"*.
- **Sub-headline:** 1–2 short lines explaining the core value — e.g., *"Get instant transcripts and AI-powered summaries from any YouTube video. Save time and understand long videos in seconds."*
- **Primary Action Input Group (Centered):**&#x20;
  - **Text Input:** White background, rounded corners (`8px`), placeholder text: `"Paste YouTube URL here..."`.
  - **Submit Button:** Adjacent to input on desktop (stacked on mobile), solid contrasting orange/amber button (`#F59E0B`), bold text: `"Get Transcript & Summary"`.
- **Secondary CTA (Optional — Skip for MVP):** In the reference, there is an `"Add to Chrome"` button below an `"OR"` divider. **For MVP, omit the Chrome Extension button** to keep focus strictly on the web tool.
- **Feature Highlights Row (3 Horizontal Icon + Text items):**&#x20;
  1. `📄` **Instant Transcript**
  2. `✨` **AI Key Takeaways**
  3. `🌐` **100+ Languages**

### C. Announcement / Promo Strip (Full-Width Dark Bar)

- Slim dark bar right below the hero (`#0B0B19`).
- **Content:** Centered clickable text link — e.g., *"⚡ Save hours of watching — Try AI Video Summarizer for Free →"*.

### D. Feature Overview & "How It Works" Section (Narrow Centered Column)

1. **Intro Card / Banner:**&#x20;
   - Large rounded coral-red header card (`border-radius: 16px`) with white bold text + rocket emoji (`🚀`): *"Effortlessly Extract Transcripts & Summarize Videos with AI!"*
   - Short 3-line intro paragraph + purple pill badge (`New Features 😎`).
   - Bullet list highlighting core features (**AI Summary & Key Points**, **Remove Unwanted Sections**, **One-Click Copy & Translate**).
2. **How to Use Block:**&#x20;
   - Soft pink pill header: `"How to Generate a Transcript & Summary 🎥"`.
   - Numbered list (`1, 2, 3`):&#x20;
     1. Paste the YouTube video link and click "Get Transcript & Summary."
     2. Read the AI-generated summary and key takeaways immediately.
     3. Browse, search, copy, or translate the full timestamped transcript.
3. **Mid-Page Repeated Input Box ("Try it below 👇"):**&#x20;
   - Replicates the Hero URL input + button inside a bright yellow rounded container (`border-radius: 12px`) so users who scroll down don't have to scroll back up to use the tool.
   - Followed by a short bullet list of what users get (**Side-by-side Video Player**, **AI Summary Panel**, **One-Click Copy**, **Clickable Timestamps**).

### E. Use-Case & Audience Sections (Narrow Centered Column)

Use distinct colored pill headers (`border-radius: 999px` or `12px`) followed by short paragraphs and bullet points:

- **Purple Pill:** `"Why You Need AI Transcripts & Summaries? 🤔"` — Explains saving time on long podcasts, lectures, and tutorials.
- **Dark Green Pill:** `"For Students & Note Takers 📝"` — Highlights extracting study notes and jumping to exact video timestamps.
- **Light Mint Green Pill:** `"For Content Creators & Researchers 🎬"` — Highlights repurposing video content into articles, tweets, and research notes.
- **Soft Yellow Pill:** `"Built-in AI Understanding 🤖"` — Explains how our built-in AI automatically summarizes, extracts key points, and answers questions (improving on the reference site, which required users to copy-paste into external tools).

### F. FAQ Accordion Section

- **Header:** Green rounded badge reading `"FAQ"`.
- **Accordion List:** Clean vertical list of questions with right-aligned chevron icons (`⌄` / `⌃`).&#x20;
  - Clicking a question smoothly expands the answer text underneath.
  - Suggested questions: *Is it free to use? How accurate is the AI summary? Is there a video length limit? Can I translate the transcript? Can I download the transcript & summary?*

### G. Bottom CTA & Footer

- **Bottom CTA Button:** Full-width (within the narrow container) yellow button: `"Get YouTube Transcript & AI Summary For Free!"` — clicking scrolls smoothly back up to the hero input box and focuses the input field.
- **Footer (Full-Width Dark Bar #0B0B19):**`#0B0B19`&#x20;
  - **Top Row:** Disclaimer text (*"Independent service, not affiliated with YouTube or Google..."*).
  - **Bottom Row:** Copyright info on the left; inline links on the right (`Terms and Conditions`, `Privacy Policy`, `Contact`).

## 3. Interactive States & Edge Cases (For FE Dev)

- **Input Validation:** If the user clicks submit with an empty box or non-YouTube URL, show an inline red error message right below the input (e.g., *"Please enter a valid YouTube video URL"*).
- **Loading State:** Once a valid URL is submitted, show a loading spinner inside the button and transition to the Results Workspace (or display a progress bar: *"Fetching transcript... Generating AI summary..."*).
- **Mobile Responsiveness:**&#x20;
  - Hero input box and submit button should stack vertically (`width: 100%`) on screens `< 640px`.
  - The 3 feature highlights under the hero should stack or wrap cleanly on small screens.
  - Narrow reading container adds `16px` – `20px` horizontal padding on mobile.


# Frontend UI/UX Specification: Result Workspace Page

**Reference Design:** `YouTubeToTranscript.com` Result View (see attached screenshots)\
&#x20;**Product Goal:** Display the extracted YouTube transcript alongside interactive AI summarization and analysis tools in a clean, distraction-free two-column workspace. *(Note: Omit all third-party display ads / bottom sticky ad banners seen in the reference screenshots).*

## 1. Page Layout Overview

- **Top Header & Quick-Search Bar:** Compact version of the Homepage hero so users can immediately paste a *new* YouTube URL without returning to the homepage.
- **Video Title Header:** Centered video title and channel metadata.
- **Main Workspace (2-Column Split Grid):**&#x20;
  - **Container Width:** `max-width: 1200px` – `1280px`, centered with `24px` horizontal padding.
  - **Desktop Grid:** `50% / 50%` (or `48% / 52%`) equal-height or independent-scrolling cards with `20px` gap.
  - **Left Card:** Video Player + Full Transcript.
  - **Right Card:** AI Summary & Insights Studio.

## 2. Section-by-Section Component Details

### A. Top Bar & Compact URL Input Banner

1. **Dismissible Bookmark Strip (Optional):** Thin amber bar (`#F59E0B`) at the very top: *"🔥 Finding this tool useful? Bookmark us (Cmd/Ctrl + D) for easy access!"*`Cmd/Ctrl + D` with a close `×` button.
2. **Navigation Header (height: 60px, White):**`height: 60px` Left hamburger menu (`☰`), center Brand Logo, right User Profile icon (`👤`).
3. **Compact URL Bar (Full-Width Yellow/Brand Banner, padding: 20px 0):**`padding: 20px 0`&#x20;
   - Centered horizontal input group: White URL input (`"Paste YouTube URL here..."`) + Primary Submit Button (`"Get Transcript & Summary"`).
   - *(Note: Remove the large empty white gap below the yellow bar seen in the reference screenshot—go directly to the Video Title section with 32px top margin).*`32px`

### B. Video Metadata Header (Centered)

- **Video Title (H1):**`H1` Bold, centered title (`22px`–`26px`), e.g., *"Transcript of [Video Title]"* (supports multi-language Unicode fonts cleanly, including Burmese/Myanmar script).
- **Subtitle / Channel Row:** Centered muted text (`14px`) below the title:&#x20;
  - `Author: [Channel Name]` • `👍 Like` • `🔔 Subscribe` • `↗ Share` (opens YouTube channel/video or copies share link).

### C. Left Column Card: Video & Transcript (`border: 1px solid #E5E7EB`, `border-radius: 16px`, `padding: 20px`)

1. **Card Header Row:**&#x20;
   - **Left:** Title `"Transcript"` (`18px`, Bold).
   - **Right:** Pin / Sticky toggle icon button (`📌`) — allows users to keep the embedded video player pinned/visible while scrolling through long transcript lines.
2. **Embedded YouTube Player:**&#x20;
   - `16:9` responsive iframe embed of the YouTube video (`border-radius: 12px`, `overflow: hidden`).
3. **Transcript Action Controls (Directly below video):**&#x20;
   - **Row 1 (2-Column Split):**&#x20;
     - **Primary Button (70% width):** Solid orange/brand button (`#EA580C` or primary accent) with copy icon: `"Copy"` (changes briefly to `"✓ Copied!"` on click).
     - **Toggle Button (30% width):** Outlined/soft-tinted button with clock icon: `"Timestamp OFF"` / `"Timestamp ON"`.
   - **Row 2 (Full Width):**&#x20;
     - Outlined button with translate icon: `"Translate"` (opens a language dropdown to translate transcript text).
4. **Transcript Body Text:**&#x20;
   - Clean, readable paragraph/line blocks (`15px`, `line-height: 1.6`, dark gray `#1F2937`).
   - **Interactive Behavior:** When timestamps are toggled ON, display clickable timestamps (e.g., `01:24`) next to each segment; clicking any line or timestamp seeks the embedded YouTube player to that exact second and starts playing.
5. **Bottom of Left Card:**&#x20;
   - Full-width soft orange button (`#FDBA74` / `#FB923C`): `"⬆ Back To Top"` — smoothly scrolls back to the top of the page.

### D. Right Column Card: AI Features & Summary Studio (`border: 1px solid #E5E7EB`, `border-radius: 16px`, `padding: 20px`)

1. **Card Header:**&#x20;
   - **Left:** Title `"AI Features"` (`18px`, Bold) + subtitle `"Transform your transcript with AI-powered insights"` (`13px`, muted gray).
   - **Right:** Small outlined `"Feedback"` button.
2. **Search AI Features Input:**&#x20;
   - Rounded search input (`border-radius: 8px`) with magnifying glass icon: `"Search AI features..."` (filters the AI tool cards below in real time).
3. **Output Language Selector Box:**&#x20;
   - Soft cream/peach tinted container (`#FFF7ED`, `border-radius: 10px`, `padding: 12px`):
   - **Left:** Language icon (`文A`) + label `"Output Language"` and subtext `"AI responses will be in this language"`.
   - **Right:** Dropdown selector (default: `"English"`, supports Burmese, Thai, Japanese, Spanish, etc.).
4. **Auto-Generated / Quick-Access AI Result Area (Important Enhancement for Our Product):**&#x20;
   - *Note for Dev:* Because our core value is helping users understand videos immediately without extra clicks, **automatically generate and display the "Summary" right inside this right panel on page load** (or show a clean tab/output drawer at the top of the right card), while keeping the AI feature cards below so users can generate deeper insights with one click.
5. **Popular Features Grid (Highlighted Soft Cream Box #FFFBEB, border-radius: 12px, padding: 16px):**`#FFFBEBborder-radius: 12pxpadding: 16px`&#x20;
   - Section header: `⚡ Popular Features`
   - **2x2 Grid of Clickable Cards** (white background, subtle border, centered icon badge + bold title + 1-line subtitle):&#x20;
     1. **Summary** — *Comprehensive overview*
     2. **Key Insights** — *Main takeaways*
     3. **Clean Transcript** — *Remove filler words*
     4. **Proper Notes** — *Comprehensive notes*
6. **Categorized AI Tools Accordion Stack:**&#x20;
   - Vertical stack of expandable category cards (`border: 1px solid #FDE68A`, `border-radius: 10px`, `padding: 14px`) with left icon badge, title, subtitle, and right chevron (`⌄`):&#x20;
     - **Basic Content** — *Summaries and transcripts*
     - **Analysis** — *Deep insights and patterns*
     - **Study & Education** — *Learning and note-taking tools (Quizzes, Flashcards, Study Guide)*
     - **Content Creation** — *Social media threads, blog posts, video scripts*
     - **Specialized** — *Advanced analysis tools (Q&A / Ask the Video)*
   - Clicking any category expands its sub-tools; clicking any AI tool generates the AI output in the selected Output Language with a `"Copy Summary"` button.

## 3. UI States & Responsive Behavior (For FE Dev)

- **AI Generation Loading State:** While the AI summary or selected AI feature is generating, show a smooth shimmer/skeleton loader inside the right panel with status text (e.g., *"Analyzing transcript & writing summary..."*).
- **Transcript Unavailable / Error State:** If a YouTube video has captions disabled or is private, display a friendly alert inside the Left Card (*"No captions found for this video"*).
- **Mobile Layout (< 768px):**`< 768px`&#x20;
  - Stack the 2-column grid into a single column:&#x20;
    1. Embedded Video Player
    2. **AI Summary / AI Features** (prioritized near the top on mobile so users can read the summary immediately without scrolling past a massive transcript)
    3. Full Transcript Card


faq

static data for FAQ section. [
  {
    "id": 1,
    "question": "Is YouTube To Transcript free to use?",
    "answer": "Yes, YouTube To Transcript is completely free to use. You can easily extract subtitles/transcripts generated by YouTube from YouTube videos without any cost.",
    "defaultOpen": true
  },
  {
    "id": 2,
    "question": "How do I access the transcript after generating it?",
    "answer": "Once you've generated the transcript, you can copy it with just one click using the provided Copy button. You can also view the transcript alongside the video using the Embedded Player.",
    "defaultOpen": false
  },
  {
    "id": 3,
    "question": "Can I translate the transcript to other languages?",
    "answer": "Absolutely! YouTube To Transcript allows you to translate the subtitles/transcript to over 125 languages. Simply select your desired language using the Change Language button.",
    "defaultOpen": false
  },
  {
    "id": 4,
    "question": "Is there a limit to the length of the video I can transcribe?",
    "answer": "Currently, there are no limits on the length of the video you can transcribe. You can transcribe videos of any duration seamlessly.",
    "defaultOpen": false
  },
  {
    "id": 5,
    "question": "How long does it take to generate the transcript?",
    "answer": "The transcript is generated almost instantly after you paste the YouTube video link and click \"Get Transcript.\" You'll have your transcript ready within seconds!",
    "defaultOpen": false
  },
  {
    "id": 6,
    "question": "Can I download the transcript?",
    "answer": "Currently, we do not offer a download option for the transcript directly from our platform. However, you can easily copy the transcript and paste it into your preferred document or application for further use. We plan to support this feature in the future.",
    "defaultOpen": false
  },
  {
    "id": 7,
    "question": "Is there a limit to the number of transcripts I can generate?",
    "answer": "No, there are no limits on the number of transcripts you can generate. Feel free to transcribe as many YouTube videos as you need!",
    "defaultOpen": false
  },
  {
    "id": 8,
    "question": "Do you offer a YouTube Transcript API?",
    "answer": "Yes! If you need programmatic access to YouTube transcripts, check out our YouTube Transcript API. It's built for developers and offers reliable transcript extraction with low bulk pricing.",
    "link": {
      "text": "YouTube Transcript API",
      "url": "https://transcriptapi.com/?utm_source=youtubetotranscript&utm_medium=homepage&utm_campaign=faq"
    },
    "defaultOpen": false
  }
]