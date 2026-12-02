import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/registry/default/ui/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible";

export default function Particle() {
  return (
    <Collapsible className="w-full">
      <CollapsibleTrigger render={<Button size="sm" variant="outline" />}>
        Searchable panel
        <ChevronDownIcon className="size-4 in-data-panel-open:rotate-180 transition-transform duration-200" />
      </CollapsibleTrigger>
      <CollapsiblePanel hiddenUntilFound>
        <p className="pt-3 text-muted-foreground text-sm leading-6">
          With{" "}
          <code className="font-mono text-foreground text-xs">
            hiddenUntilFound
          </code>
          , the browser can match text inside this collapsed panel via
          find-in-page and reveal it automatically.
        </p>
      </CollapsiblePanel>
    </Collapsible>
  );
}
