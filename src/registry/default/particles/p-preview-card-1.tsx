import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar";
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from "@/registry/default/ui/preview-card";

export default function Particle() {
  return (
    <p className="text-muted-foreground text-sm">
      Built and maintained by{" "}
      <PreviewCard>
        <PreviewCardTrigger
          className="font-medium text-foreground underline underline-offset-4"
          href="https://taut-ui.com"
          rel="noreferrer"
          target="_blank"
        >
          @taut-ui
        </PreviewCardTrigger>
        <PreviewCardPopup>
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage
                alt="Taut UI"
                src="https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=128&h=128&dpr=2&q=80"
              />
              <AvatarFallback>TU</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-medium text-foreground">Taut UI</span>
              <span className="text-muted-foreground text-xs">@taut-ui</span>
            </div>
          </div>
          <p className="text-muted-foreground text-xs leading-5">
            Accessible React components built on Base UI and Tailwind CSS v4
            with pure CSS spring motion.
          </p>
        </PreviewCardPopup>
      </PreviewCard>
      .
    </p>
  );
}
