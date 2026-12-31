import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function SiteLogo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <MessageCircle size={21} strokeWidth={2.2} />
      </div>

      <span className="text-2xl font-black tracking-[-1.5px]">
        chatlify<span className="text-primary">.</span>
      </span>
    </Link>
  );
}
