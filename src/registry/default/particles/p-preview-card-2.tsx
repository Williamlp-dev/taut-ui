import { Badge } from "@/registry/default/ui/badge";
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from "@/registry/default/ui/preview-card";

export default function Particle() {
  return (
    <p className="text-muted-foreground text-sm">
      Hover{" "}
      <PreviewCard>
        <PreviewCardTrigger
          className="font-medium text-foreground underline underline-offset-4"
          closeDelay={150}
          delay={200}
          href="https://base-ui.com"
          rel="noreferrer"
          target="_blank"
        >
          @base-ui/react
        </PreviewCardTrigger>
        <PreviewCardPopup side="top">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium font-mono text-foreground text-xs">
              @base-ui/react
            </span>
            <Badge size="sm" variant="secondary">
              v1.9.0
            </Badge>
          </div>
          <p className="text-muted-foreground text-xs leading-5">
            Unstyled, accessible React component primitives for building design
            systems and web applications.
          </p>
        </PreviewCardPopup>
      </PreviewCard>{" "}
      for a faster top-aligned preview.
    </p>
  );
}
