import { LoaderIcon } from "lucide-react";

export function LoaderUI() {
  // h-16 + 1 for border in navbar => 65px
  return (
    <div className="flex h-[calc(100vh-4rem-1px)] items-center justify-center">
      <LoaderIcon className="text-muted-foreground h-8 w-8 animate-spin" />
    </div>
  );
}
