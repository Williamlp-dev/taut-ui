"use client";

import * as React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/default/ui/pagination";

const totalPages = 10;

function getPages(
  current: number,
): (number | "start-ellipsis" | "end-ellipsis")[] {
  if (current <= 3) return [1, 2, 3, 4, "end-ellipsis", totalPages];
  if (current >= totalPages - 2) {
    return [
      1,
      "start-ellipsis",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }
  return [
    1,
    "start-ellipsis",
    current - 1,
    current,
    current + 1,
    "end-ellipsis",
    totalPages,
  ];
}

export default function Particle() {
  const [page, setPage] = React.useState(2);

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            render={<button disabled={page === 1} type="button" />}
          />
        </PaginationItem>
        {getPages(page).map((item) => (
          <PaginationItem key={item}>
            {typeof item === "number" ? (
              <PaginationLink
                isActive={item === page}
                onClick={() => setPage(item)}
                render={<button type="button" />}
              >
                {item}
              </PaginationLink>
            ) : (
              <PaginationEllipsis />
            )}
          </PaginationItem>
        ))}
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
