/**
 * Types for the static homepage content.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarContent {
  logo: string;
  menu: NavLink[];
  loginLabel: string;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  inputPlaceholder: string;
  buttonLabel: string;
  supportingText: string;
}

/** lucide-react icon names (kebab-case) used by the feature cards. */
export type FeatureIconName = "file-text" | "brain" | "lightbulb" | "notebook-pen";

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: FeatureIconName;
}

export interface HowItWorksStep {
  number: number;
  title: string;
  description: string;
}

export interface HowItWorksContent {
  title: string;
  subtitle: string;
  steps: HowItWorksStep[];
}

export interface UseCase {
  id: string;
  title: string;
  description: string;
  examples: string[];
}

export interface AiFeatureItem {
  id: string;
  title: string;
  description: string;
}

export interface AiFeaturesContent {
  title: string;
  subtitle: string;
  items: AiFeatureItem[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterContent {
  description: string;
  links: NavLink[];
  disclaimer: string;
  copyright: string;
  /** The footer's YouTube URL box: same submit flow as the homepage hero. */
  quickAction: { placeholder: string; buttonLabel: string };
}

export interface HomepageData {
  navbar: NavbarContent;
  hero: HeroContent;
  features: FeatureItem[];
  howItWorks: HowItWorksContent;
  useCases: UseCase[];
  aiFeatures: AiFeaturesContent;
  faqTitle: string;
  faqSubtitle: string;
  faq: FaqItem[];
  footer: FooterContent;
}
