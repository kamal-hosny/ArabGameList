import Link from "next/link";
import { ArrowLeft, Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <Card className="w-full max-w-md rounded-xl text-center">
        <CardHeader className="items-center space-y-3">
          <div className="flex size-12 items-center justify-center rounded-xl border bg-muted">
            <Gamepad2 className="size-6 text-muted-foreground" />
          </div>
          <CardTitle className="text-3xl font-bold">404</CardTitle>
          <CardDescription>
            This level doesn&apos;t exist or may have been moved.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Head back to the ArabGameList home page to browse your game
            collection or sign in to your account.
          </p>
        </CardContent>
        <CardFooter className="justify-center gap-3">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="size-4" />
              Back to home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/signin">Sign in</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
