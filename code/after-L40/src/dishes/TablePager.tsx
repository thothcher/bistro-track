import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type TablePagerProps = {
  pageIndex: number; // 0 = the first page
  pageCount: number;
  pageSize: number;
  pageSizes: number[];
  onPage: (index: number) => void;
  onPageSize: (size: number) => void;
};

// The pager gets plain numbers, not the table object. The table object stays the SAME object
// while its state changes. With the React Compiler on (vite.config.ts), a child whose only prop
// is `table` looks unchanged, is skipped, and shows "Page 1 of 3" forever (we tried it: the
// pager test fails with the compiler and passes without it). Numbers change when the page
// changes, so this pager redraws when it should.
export function TablePager({
  pageIndex,
  pageCount,
  pageSize,
  pageSizes,
  onPage,
  onPageSize,
}: TablePagerProps) {
  const pages = Math.max(1, pageCount);
  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center gap-3 text-sm">
      <label className="flex items-center gap-2">
        Rows per page
        <select
          className="field h-8 w-20"
          value={pageSize}
          onChange={(e) => onPageSize(Number(e.target.value))}
        >
          {pageSizes.map((size) => (
            <option key={size}>{size}</option>
          ))}
        </select>
      </label>
      <p className="ml-auto font-medium tabular-nums">
        Page {Math.min(pageIndex + 1, pages)} of {pages}
      </p>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label="Previous page"
        disabled={pageIndex === 0}
        onClick={() => onPage(pageIndex - 1)}
      >
        <ChevronLeft />
      </Button>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label="Next page"
        disabled={pageIndex + 1 >= pages}
        onClick={() => onPage(pageIndex + 1)}
      >
        <ChevronRight />
      </Button>
    </nav>
  );
}
