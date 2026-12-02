"use client";

import { Badge } from "@/registry/default/ui/badge";
import {
  PreviewCard,
  PreviewCardCreateHandle,
  PreviewCardPopup,
  PreviewCardTrigger,
} from "@/registry/default/ui/preview-card";

interface Resource {
  name: string;
  tag: string;
  href: string;
  summary: string;
}

const resources: Record<"baseUi" | "tailwind", Resource> = {
  baseUi: {
    href: "https://base-ui.com",
    name: "Base UI",
    summary:
      "Unstyled, accessible primitives with focus management and keyboard navigation built in.",
    tag: "Primitives",
  },
  tailwind: {
    href: "https://tailwindcss.com",
    name: "Tailwind CSS",
    summary:
      "Utility-first CSS framework with native CSS variables, OKLCH tokens, and v4 performance.",
    tag: "Styling",
  },
};

const resourceHandle = PreviewCardCreateHandle<Resource>();

export default function Particle() {
  return (
    <p className="text-center text-muted-foreground text-sm leading-6">
      Taut UI pairs{" "}
      <PreviewCardTrigger
        className="font-medium text-foreground underline underline-offset-4"
        delay={250}
        handle={resourceHandle}
        href={resources.baseUi.href}
        payload={resources.baseUi}
        rel="noreferrer"
        target="_blank"
      >
        Base UI
      </PreviewCardTrigger>{" "}
      with{" "}
      <PreviewCardTrigger
        className="font-medium text-foreground underline underline-offset-4"
        delay={250}
        handle={resourceHandle}
        href={resources.tailwind.href}
        payload={resources.tailwind}
        rel="noreferrer"
        target="_blank"
      >
        Tailwind CSS
      </PreviewCardTrigger>{" "}
      for tactile components.
      <PreviewCard handle={resourceHandle}>
        {({ payload }) => (
          <PreviewCardPopup>
            {payload && (
              <>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-foreground">
                    {payload.name}
                  </span>
                  <Badge size="sm" variant="secondary">
                    {payload.tag}
                  </Badge>
                </div>
                <p className="text-muted-foreground text-xs leading-5">
                  {payload.summary}
                </p>
              </>
            )}
          </PreviewCardPopup>
        )}
      </PreviewCard>
    </p>
  );
}
