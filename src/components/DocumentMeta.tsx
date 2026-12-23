import { cn } from "cn";

interface DocumentMetaProps {
  label: string;
  date: string;
  isoDate: string;
  className?: string;
}

/* The `type | date` line under every document title. */
export function DocumentMeta({ label, date, isoDate, className }: DocumentMetaProps) {
  return (
    <span className={cn("flex items-center gap-3 text-sm text-muted-foreground", className)}>
      <span>{label}</span>
      <span aria-hidden="true" className="h-3.5 w-px bg-current opacity-60" />
      <time dateTime={isoDate}>{date}</time>
    </span>
  );
}
