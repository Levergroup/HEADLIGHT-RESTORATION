import Link from "next/link";
import { MapPin } from "lucide-react";

interface CityTagProps {
  name: string;
  href?: string;
}

export function CityTag({ name, href }: CityTagProps) {
  const classes =
    "inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-medium text-navy transition-colors hover:border-accent hover:text-accent";

  if (!href) {
    return (
      <span className={classes}>
        <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        {name}
      </span>
    );
  }

  return (
    <Link href={href} className={classes}>
      <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      {name}
    </Link>
  );
}
