import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  count?: number;
  href?: string;
  linkLabel?: string;
}

export function SectionHeader({ title, count, href, linkLabel = "View all" }: SectionHeaderProps) {
  return (
    <div className="mb-4 flex items-center justify-between gap-4">
      <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
        {title}
        {count !== undefined && (
          <span className="rounded-md border border-border px-1.5 text-xs font-medium text-muted-foreground">
            {count}
          </span>
        )}
      </h2>
      {href && (
        <Link
          href={href}
          className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {linkLabel}
          <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
