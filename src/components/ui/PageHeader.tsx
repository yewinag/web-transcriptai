import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface PageHeaderProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Optional content on the right, such as "Signed in as ...". */
  aside?: ReactNode;
}

/** Cream banner used at the top of the account pages. */
export function PageHeader({ icon: Icon, title, description, aside }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-3 rounded-card border border-amber-line bg-cream p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
          <Icon aria-hidden className="size-6" />
          {title}
        </h1>
        <p className="text-sm text-muted">{description}</p>
      </div>
      {aside && <div className="text-sm">{aside}</div>}
    </header>
  );
}
