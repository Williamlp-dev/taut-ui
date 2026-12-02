"use client";

import { ChevronDownIcon } from "lucide-react";
import * as React from "react";
import { Badge } from "@/registry/default/ui/badge";
import { Button } from "@/registry/default/ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible";

export default function Particle() {
  const [open, setOpen] = React.useState(false);

  return (
    <Collapsible className="w-full" onOpenChange={setOpen} open={open}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-medium text-sm">Release notes</span>
          <Badge size="sm" variant={open ? "success" : "secondary"}>
            {open ? "Open" : "Closed"}
          </Badge>
        </div>
        <CollapsibleTrigger
          aria-label="Toggle release notes"
          render={<Button size="icon-sm" variant="outline" />}
        >
          <ChevronDownIcon className="size-4 in-data-panel-open:rotate-180 transition-transform duration-200" />
        </CollapsibleTrigger>
      </div>
      <CollapsiblePanel>
        <p className="pt-3 text-muted-foreground text-sm leading-6">
          Added spring-based height transitions, tactile corner morphing, and
          accessible Base UI primitives with zero external animation libraries.
        </p>
      </CollapsiblePanel>
    </Collapsible>
  );
}
