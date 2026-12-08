/**
 * Static homepage content.
 */
import type { HomepageData } from "@/types/homepage";

export const homepageData: HomepageData = {
  navbar: {
    logo: "TranscriptAI",
    menu: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/#features" },
      { label: "How It Works", href: "/#how-it-works" },
      { label: "FAQ", href: "/#faq" },
    ],
    loginLabel: "Sign In",
  },

  hero: {
    eyebrow: "AI-Powered Video Understanding",
    title: "YouTube Transcript & AI Summary",
    subtitle:
      "Turn long YouTube videos into readable transcripts, clear summaries, and useful insights. Watch less, understand more.",
    inputPlaceholder: "Paste YouTube URL here...",
    buttonLabel: "Get Transcript & Summary",
    supportingText:
      "Start with a YouTube link. Let AI help you understand the content.",
  },

  features: [
    {
      id: "transcript",
      title: "Video Transcript",
      description:
        "Extract readable transcripts from supported YouTube videos.",
      icon: "file-text",
    },
    {
      id: "summary",
      title: "AI Summary",
      description:
        "Understand the main ideas without watching the entire video.",
      icon: "brain",
    },
    {
      id: "insights",
      title: "Key Insights",
      description:
        "Discover important points, concepts, and takeaways.",
      icon: "lightbulb",
    },
    {
      id: "notes",
      title: "Structured Notes",
      description:
        "Turn video content into organized and easy-to-review notes.",
      icon: "notebook-pen",
    },
  ],

  howItWorks: {
    title: "How to Understand a YouTube Video",
    subtitle: "Three simple steps to turn video content into knowledge.",
    steps: [
      {
        number: 1,
        title: "Paste YouTube URL",
        description:
          "Copy a YouTube video link and paste it into TranscriptAI.",
      },
      {
        number: 2,
        title: "Extract Transcript",
        description:
          "Get the available transcript with timestamps and navigate through the video.",
      },
      {
        number: 3,
        title: "Understand with AI",
        description:
          "Generate summaries, key insights, and structured notes.",
      },
    ],
  },

  useCases: [
    {
      id: "students",
      title: "For Students & Learners",
      description:
        "Turn educational videos and tutorials into useful study materials.",
      examples: [
        "Generate study notes",
        "Summarize long lectures",
        "Extract important concepts",
        "Create revision materials",
      ],
    },
    {
      id: "developers",
      title: "For Developers & Technology Professionals",
      description:
        "Understand technical tutorials, programming discussions, and conference talks faster.",
      examples: [
        "Extract technical concepts",
        "Summarize programming tutorials",
        "Collect important technical points",
        "Create reference notes",
      ],
    },
    {
      id: "creators",
      title: "For Content Creators",
      description:
        "Turn video content into useful material for research and content creation.",
      examples: [
        "Extract content ideas",
        "Generate video summaries",
        "Find memorable quotes",
        "Prepare content outlines",
      ],
    },
    {
      id: "professionals",
      title: "For Professionals & Researchers",
      description:
        "Save time when reviewing interviews, presentations, and educational content.",
      examples: [
        "Extract important information",
        "Organize research notes",
        "Identify key arguments",
        "Review long discussions",
      ],
    },
  ],

  aiFeatures: {
    title: "More Than Just a Transcript",
    subtitle:
      "Transform video transcripts into information you can actually use.",
    items: [
      {
        id: "summary",
        title: "Generate Summary",
        description: "Get a concise overview of the entire video.",
      },
      {
        id: "insights",
        title: "Extract Key Insights",
        description: "Identify the most important ideas and takeaways.",
      },
      {
        id: "clean-transcript",
        title: "Clean Transcript",
        description: "Make transcript content easier to read.",
      },
      {
        id: "structured-notes",
        title: "Create Structured Notes",
        description: "Organize information into clear sections and bullet points.",
      },
    ],
  },

  faqTitle: "Frequently Asked Questions",
  faqSubtitle: "Quick answers to help you get more from TranscriptAI.",

  faq: [
    {
      question: "What is TranscriptAI?",
      answer:
        "TranscriptAI helps you understand YouTube videos through transcripts and AI summaries. Pro adds key insights, structured notes, and Burmese translation.",
    },
    {
      question: "How do I generate a transcript?",
      answer:
        "Paste a supported YouTube video URL into the input field and select Get Transcript & Summary.",
    },
    {
      question: "Can I jump to a specific part of the video?",
      answer:
        "Yes. Click a transcript timestamp to navigate to the corresponding part of the video.",
    },
    {
      question: "Can I translate a transcript?",
      answer:
        "Yes, on the Pro plan. You can translate an English transcript into Burmese. Other languages are not available yet.",
    },
    {
      question: "Can AI summarize a video?",
      answer:
        "Yes. Every account can generate an AI summary: 10 per 24 hours on Guest and Free. Pro includes key insights and structured notes, with 50 AI requests per 24 hours shared across AI features.",
    },
    {
      question: "Why can't I get a transcript from some videos?",
      answer:
        "Some videos do not provide accessible captions or subtitles. Transcript availability depends on the source video.",
    },
  ],

  footer: {
    description:
      "Understand more from every video with AI-powered transcripts and insights.",
    links: [
      { label: "Home", href: "/" },
      { label: "Features", href: "/#features" },
      { label: "FAQ", href: "/#faq" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Contact", href: "/contact" },
    ],
    disclaimer:
      "TranscriptAI is an independent service and is not affiliated with YouTube or Google.",
    copyright: "© 2026 TranscriptAI. All rights reserved.",
    quickAction: {
      placeholder: "Paste YouTube URL here...",
      buttonLabel: "Get Transcript & Summary ->",
    },
  },
};
