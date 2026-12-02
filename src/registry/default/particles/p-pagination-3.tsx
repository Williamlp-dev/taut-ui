"use client";

import * as React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/default/ui/pagination";

const totalPages = 10;

export default function Particle() {
  const [page, setPage] = React.useState(2);

  return (
    <Pagination>
      <PaginationContent className="w-full max-w-sm justify-between">
        <PaginationItem>
          <PaginationPrevious
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            render={<button disabled={page === 1} type="button" />}
          />
        </PaginationItem>
        <PaginationItem>
          <span className="text-muted-foreground text-sm tabular-nums">
            Page <span className="font-medium text-foreground">{page}</span> of{" "}
            {totalPages}
          </span>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext
            onClick={() =>
              setPage((current) => Math.min(totalPages, current + 1))
            }
            render={<button disabled={page === totalPages} type="button" />}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
