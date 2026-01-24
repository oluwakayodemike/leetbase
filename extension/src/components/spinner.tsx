import { cn } from "../lib/utils";
import { LoaderIcon } from "lucide-react";

function Spinner({ className, ...props }: React.ComponentProps<typeof LoaderIcon>) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("plasmo-size-4 plasmo-animate-spin", className)}
      {...props}
    />
  );
}

export { Spinner };
