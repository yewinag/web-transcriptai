/**
 * The AI tool catalogue shown in the AI Features card. A tool with a `type` runs
 * the backend's POST /ai feature; a tool without one is laid out but not built yet.
 */
import type { AiType } from "@/types/ai";

export interface AiTool {
  label: string;
  type?: AiType;
}

export interface AiToolCategory {
  title: string;
  subtitle: string;
  tools: AiTool[];
}

/** Titles for the four features the backend can generate. */
export const AI_TITLES: Record<AiType, string> = {
  summary: "Summary",
  key_insights: "Key Insights",
  clean_transcript: "Clean Transcript",
  structured_notes: "Proper Notes",
};

export const TOOL_CATEGORIES: AiToolCategory[] = [
  {
    title: "Basic Content",
    subtitle: "Summaries and transcripts",
    tools: [
      { label: "Clean Transcript", type: "clean_transcript" },
      { label: "Summary", type: "summary" },
      { label: "Key Insights", type: "key_insights" },
      { label: "Micro Summary" },
      { label: "Short Summary" },
      { label: "Bullet Points" },
      { label: "Notable Quotes" },
    ],
  },
  {
    title: "Analysis",
    subtitle: "Deep insights and patterns",
    tools: [
      { label: "Extract Ideas" },
      { label: "Extract Insights" },
      { label: "Extract Patterns" },
      { label: "Extract Wisdom" },
    ],
  },
  {
    title: "Study & Education",
    subtitle: "Learning and note-taking tools (Quizzes, Flashcards, Study Guide)",
    tools: [
      { label: "Proper Notes", type: "structured_notes" },
      { label: "Flashcards" },
      { label: "Concept Map" },
      { label: "Q&A" },
      { label: "Outline Notes" },
      { label: "Cornell Notes" },
    ],
  },
  {
    title: "Content Creation",
    subtitle: "Social media threads, blog posts, video scripts",
    tools: [
      { label: "Viral Clips" },
      { label: "Twitter Ideas" },
      { label: "LinkedIn Article" },
      { label: "Twitter Thread" },
      { label: "Blog Article" },
      { label: "Blog Outline" },
      { label: "LinkedIn Post" },
    ],
  },
  {
    title: "Specialized",
    subtitle: "Advanced analysis tools (Q&A / Ask the Video)",
    tools: [
      { label: "Speaker ID" },
      { label: "Predictions" },
      { label: "References" },
      { label: "Main Idea" },
      { label: "Proper Nouns" },
    ],
  },
];
