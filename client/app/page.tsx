import Link from "next/link";
import {
  ArrowRight,
  BookmarkCheck,
  Compass,
  Layers,
  Sparkles,
  Trophy,
} from "lucide-react";
import { FadeIn } from "@/components/animation/fade-in";
import { GameCatalog } from "@/components/organisms/GameCatalog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const HERO_STATS = [
  { label: "Curated Titles", value: "1,200+" },
  { label: "List Categories", value: "5 Statuses" },
  { label: "Supported Platforms", value: "PC & Console" },
  { label: "Sync Engine", value: "Redux Persist" },
];

const FEATURES = [
  {
    icon: BookmarkCheck,
    title: "Track Your Backlog",
    description:
      "Organize every game into Playing, Completed, Plan to Play, On Hold, or Dropped with instant local persistence.",
  },
  {
    icon: Trophy,
    title: "Ratings & Hours Logged",
    description:
      "Keep score on your favorite campaigns and monitor total playtime across PC, PS5, Xbox, and Nintendo Switch.",
  },
  {
    icon: Layers,
    title: "Team-Ready Architecture",
    description:
      "Built on Next.js App Router, shadcn/ui tokens, Zod validation, and Redux Toolkit ready to connect to your API.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-muted/50 via-background to-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-5 gap-1.5 px-3 py-1">
              <Sparkles className="size-3.5" />
              <span>ArabGameList • Game Tracker Starter</span>
            </Badge>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Every game you play, organized in one place.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Build your personal game list, keep tabs on your backlog, and
              discover top-rated titles across every platform with a fast,
              accessible shadcn/ui interface.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/signup">
                  Create free account
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link href="/#catalog">
                  <Compass className="size-4" />
                  Explore game list
                </Link>
              </Button>
            </div>
          </FadeIn>

          <FadeIn delayMs={120} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <Card key={stat.label} className="rounded-xl bg-card/80">
                <CardHeader className="pb-2">
                  <CardDescription>{stat.label}</CardDescription>
                  <CardTitle className="text-2xl font-bold">
                    {stat.value}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* Interactive Game Catalog */}
      <GameCatalog />

      <Separator />

      {/* Features Section */}
      <section id="features" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-3">
            Built for Gamers &amp; Teams
          </Badge>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Clean foundation ready for your backend
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Every folder—store, validations, types, molecules, and auth
            flows—is wired together so the team can ship features fast.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <FadeIn key={feature.title} delayMs={idx * 80}>
                <Card className="h-full rounded-xl">
                  <CardHeader>
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg border bg-muted">
                      <Icon className="size-5 text-foreground" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
        <Card className="rounded-xl border bg-muted/30">
          <CardContent className="flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <h3 className="text-xl font-semibold tracking-tight">
                Ready to start your own game list?
              </h3>
              <p className="text-sm text-muted-foreground">
                Sign in or create an account to save your profile session and
                customize your collection.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button asChild variant="outline">
                <Link href="/signin">Sign in</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">
                  Get started
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
