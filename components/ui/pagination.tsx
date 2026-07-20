import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/ui/icon-button";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
  /** Max numbered buttons to show */
  siblingCount?: number;
};

function range(start: number, end: number) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
  siblingCount = 1,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const start = Math.max(1, page - siblingCount);
  const end = Math.min(totalPages, page + siblingCount);
  const pages = range(start, end);

  return (
    <nav aria-label="Pagination" className={cn("flex items-center gap-2", className)}>
      <IconButton
        icon={ChevronLeft}
        aria-label="Previous page"
        variant="outline"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      />
      <ul className="flex items-center gap-1">
        {start > 1 ? (
          <li>
            <PageButton page={1} current={page} onPageChange={onPageChange} />
          </li>
        ) : null}
        {start > 2 ? (
          <li className="px-1 text-muted-foreground" aria-hidden>
            …
          </li>
        ) : null}
        {pages.map((p) => (
          <li key={p}>
            <PageButton page={p} current={page} onPageChange={onPageChange} />
          </li>
        ))}
        {end < totalPages - 1 ? (
          <li className="px-1 text-muted-foreground" aria-hidden>
            …
          </li>
        ) : null}
        {end < totalPages ? (
          <li>
            <PageButton
              page={totalPages}
              current={page}
              onPageChange={onPageChange}
            />
          </li>
        ) : null}
      </ul>
      <IconButton
        icon={ChevronRight}
        aria-label="Next page"
        variant="outline"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
      />
    </nav>
  );
}

function PageButton({
  page,
  current,
  onPageChange,
}: {
  page: number;
  current: number;
  onPageChange: (p: number) => void;
}) {
  const active = page === current;
  return (
    <button
      type="button"
      aria-label={`Page ${page}`}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-2xl font-sans text-small font-semibold transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "bg-gold text-dark shadow-gold"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
      onClick={() => onPageChange(page)}
    >
      {page}
    </button>
  );
}
