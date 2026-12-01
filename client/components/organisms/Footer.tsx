import Link from "next/link";
import { Gamepad2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Link
              href="/"
              className="flex items-center gap-2 font-semibold tracking-tight"
            >
              <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Gamepad2 className="size-4" />
              </span>
              <span>ArabGameList</span>
            </Link>
            <p className="max-w-sm text-sm text-muted-foreground">
              Track what you are playing, rate completed titles, and organize
              your personal gaming backlog in one clean hub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <Link
              href="/#catalog"
              className="hover:text-foreground transition-colors"
            >
              Game List
            </Link>
            <Link
              href="/signin"
              className="hover:text-foreground transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="hover:text-foreground transition-colors"
            >
              Create account
            </Link>
          </div>
        </div>

        <Separator className="my-6" />

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ArabGameList. Built with Next.js &amp; shadcn/ui.</p>
          <p>Starter template ready for team collaboration.</p>
        </div>
      </div>
    </footer>
  );
}
