import { cn } from "@workspace/ui/lib/utils";
import { ArrowUpLeft } from "lucide-react";

function AnimatedArrow({
  className,
  size = 20,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <ArrowUpLeft
      className={cn(
        `group-hover:text-light transition group-hover:rotate-90`,
        className
      )}
      size={size}
    />
  );
}

export default AnimatedArrow;
