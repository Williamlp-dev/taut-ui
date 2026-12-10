import { ChevronDownIcon } from "lucide-react";
import { Badge } from "@/registry/default/ui/badge";
import { Button } from "@/registry/default/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from "@/registry/default/ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible";
import { Separator } from "@/registry/default/ui/separator";

const packages = [
  { name: "@base-ui/react", version: "v1.9.0" },
  { name: "tailwindcss", version: "v4.3.3" },
  { name: "lucide-react", version: "v1.73.0" },
];

export default function Particle() {
  return (
    <Card className="w-full">
      <Collapsible defaultOpen>
        <CardHeader className="items-center">
          <CardTitle>Dependencies</CardTitle>
          <CardDescription>3 packages installed</CardDescription>
          <CardAction>
            <CollapsibleTrigger
              aria-label="Toggle dependencies"
              render={<Button size="icon-sm" variant="tonal" />}
            >
              <ChevronDownIcon className="size-4 in-data-panel-open:rotate-180 transition-transform duration-200" />
            </CollapsibleTrigger>
          </CardAction>
        </CardHeader>
        <CollapsiblePanel>
          <CardPanel className="pt-0">
            {packages.map((pkg, index) => (
              <div key={pkg.name}>
                {index > 0 && <Separator />}
                <div className="flex items-center justify-between py-2.5 text-sm">
                  <span className="font-medium text-foreground">
                    {pkg.name}
                  </span>
                  <Badge size="sm" variant="secondary">
                    {pkg.version}
                  </Badge>
                </div>
              </div>
            ))}
          </CardPanel>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}
