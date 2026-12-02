"use client";

import * as React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/default/ui/pagination";

const pages = [1, 2, 3, 4, 5];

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
        {pages.map((item) => (
          <PaginationItem key={item}>
            <PaginationLink
              isActive={item === page}
              onClick={() => setPage(item)}
              render={<button type="button" />}
            >
              {item}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            onClick={() =>
              setPage((current) => Math.min(pages.length, current + 1))
            }
            render={<button disabled={page === pages.length} type="button" />}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
