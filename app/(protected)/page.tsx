import { LogoutButton } from "@/components/auth/logout-button";
import { SiteLogo } from "@/components/shared/site-logo";

export const instant = false;

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-background">
      <header className="border-b border-guide-line">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 md:border-x md:border-guide-line">
          <SiteLogo />

          <LogoutButton />
        </div>
      </header>

      <main className="mx-auto min-h-[calc(100dvh-72px)] max-w-7xl md:border-x md:border-guide-line" />
    </div>
  );
}
