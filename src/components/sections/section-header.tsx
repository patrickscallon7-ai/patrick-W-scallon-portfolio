import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export const SectionHeader = ({ id, title, desc, className }: { id: string; title: string | ReactNode; desc?: string; className?: string }) => {
  return (
    <div id={`${id}-header`} className={cn("mx-auto grid max-w-3xl gap-4 text-center", className)}>
      <h2 className="display-md text-foreground">{title}</h2>
      {desc && <p className="lede mx-auto text-charcoal">{desc}</p>}
    </div>
  );
};
