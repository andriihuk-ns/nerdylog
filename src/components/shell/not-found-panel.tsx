import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NerdylogLogo } from "@/components/brand/nerdylog-logo";
import { Button } from "@/components/ui/button";

export interface NotFoundPanelProps {
  code: string;
  title: string;
  description: string;
  actionLabel: string;
  /** Where the primary action goes; defaults to the signed-in home. */
  homeHref?: string;
}

/**
 * 404 body shared by the root and dashboard not-found boundaries. Presentational and
 * server-renderable: the boundaries resolve next-intl copy, so this adds no client JS to
 * page routes (see the root not-found guidance in the Next docs).
 */
export function NotFoundPanel({ code, title, description, actionLabel, homeHref = "/my-time" }: NotFoundPanelProps) {
  return (
    <div className="flex min-h-[60vh] flex-1 items-center justify-center px-4 py-16">
      <div className="flex w-full max-w-md flex-col items-center gap-6 text-center">
        <NerdylogLogo height={22} />
        <p className="tabular text-7xl font-semibold tracking-tight text-primary">{code}</p>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="text-muted-foreground">{description}</p>
        </div>
        <Button asChild size="lg" className="hit-target">
          <Link href={homeHref}>
            <ArrowLeft aria-hidden />
            {actionLabel}
          </Link>
        </Button>
      </div>
    </div>
  );
}
