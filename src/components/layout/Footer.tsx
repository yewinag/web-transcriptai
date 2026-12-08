import Image from "next/image";
import Link from "next/link";
import { BookOpen, FileText, Lightbulb, Sparkles, type LucideIcon } from "lucide-react";
import { UrlInput } from "@/components/home/UrlInput";
import type { FooterContent, NavLink } from "@/types/homepage";

interface FooterProps {
  content: FooterContent;
  /** The wordmark, the same text as the navbar logo. */
  brand: string;
}

/**
 * Links to routes that exist are real links. Any other route is a placeholder link
 * until its page is built, so it never leads to a 404.
 */
const EXISTING_ROUTES = ["/", "/contact", "/privacy", "/terms"];

function isAvailable(href: string): boolean {
  return EXISTING_ROUTES.includes(href) || href.startsWith("/#") || href.startsWith("#");
}

const linkClass =
  "rounded-input text-sm text-muted hover:text-navy hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function FooterLink({ link }: { link: NavLink }) {
  if (isAvailable(link.href)) {
    return (
      <Link href={link.href} className={linkClass}>
        {link.label}
      </Link>
    );
  }
  // An <a> without href is an HTML placeholder link: same look, not focusable,
  // not clickable, and announced as plain text rather than as a broken link.
  return (
    <a aria-disabled="true" className="cursor-default text-sm text-muted/60">
      {link.label}
    </a>
  );
}

// Feature pills: soft pastel tints from the homepage palette.
const PILLS: { label: string; icon: LucideIcon; className: string }[] = [
  { label: "Auto-Transcript", icon: FileText, className: "bg-tint-mint text-pill-green" },
  { label: "AI Summary", icon: Sparkles, className: "bg-tint-yellow text-navy" },
  { label: "Study Mode", icon: BookOpen, className: "bg-tint-lavender text-navy" },
  { label: "Key Takeaways", icon: Lightbulb, className: "bg-tint-pink text-navy" },
];

/** A small four-point sparkle. Decorative, so hidden from assistive technology. */
function Sparkle({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-4 ${className}`}>
      <path
        d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Footer in the homepage's pastel style: a mint-to-white gradient with a soft
 * curved top edge. Links stay in one row; there are no link columns.
 */
export function Footer({ content, brand }: FooterProps) {
  return (
    <footer className="relative overflow-hidden bg-linear-to-b from-[#F0FDF4] via-[#F8FAFC] to-white text-navy">
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-6 w-full"
      >
        <path
          d="M0 24 Q360 2 720 16 T1440 12"
          fill="none"
          stroke="#bbf7d0"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="mx-auto grid max-w-workspace gap-10 px-4 pt-14 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-4">
          <div className="relative flex w-fit items-center gap-2">
            <Image src="/logo.svg" alt="" width={28} height={28} className="size-7" />
            <span className="text-xl font-extrabold tracking-tight">{brand}</span>
            <Sparkle className="footer-float absolute -top-2 -right-4 text-[#86efac]" />
          </div>
          <p className="leading-relaxed">{content.description}</p>
          <p className="text-sm leading-relaxed text-muted">{content.disclaimer}</p>
          <ul className="flex flex-wrap gap-2">
            {PILLS.map(({ label, icon: Icon, className }) => (
              <li key={label}>
                <span
                  className={`pill-lift inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold ${className}`}
                >
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative rounded-card border border-line-mint bg-white/80 p-5 shadow-sm">
          <Sparkle className="footer-twinkle absolute -top-2 right-6 text-[#fde68a]" />
          <UrlInput
            variant="footer"
            placeholder={content.quickAction.placeholder}
            buttonLabel={content.quickAction.buttonLabel}
          />
        </div>
      </div>

      {/* pb-24 on small screens keeps the floating help button clear of the links. */}
      <div className="mx-auto mt-12 flex max-w-workspace flex-col gap-4 border-t border-line-mint px-4 pt-6 pb-24 sm:px-6 sm:pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1 text-sm text-muted">
          <p>{content.copyright}</p>
          <p>Made with ♥ for learners everywhere.</p>
        </div>
        <nav aria-label="Footer" className="lg:pr-20">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {content.links.map((link) => (
              <li key={link.label}>
                <FooterLink link={link} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
