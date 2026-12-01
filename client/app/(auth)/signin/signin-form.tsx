"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Gamepad2, LogIn } from "lucide-react";
import { FormField } from "@/components/molecules/form-field";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAppDispatch, useAppSelector } from "@/hooks/use-redux";
import { signInSuccess, signOut } from "@/store/slices/authSlice";
import {
  extractZodFieldErrors,
  signInSchema,
  type SignInInput,
} from "@/validations/auth";

export function SigninForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState<Partial<Record<keyof SignInInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const parsed = signInSchema.safeParse({ email, password, rememberMe });
    if (!parsed.success) {
      setErrors(extractZodFieldErrors(parsed.error));
      setSubmitting(false);
      return;
    }

    setErrors({});
    dispatch(signInSuccess({ email: parsed.data.email }));
    setSubmitting(false);
    router.push("/");
  };

  const handleDemoSignIn = () => {
    dispatch(
      signInSuccess({
        email: "player@arabgamelist.dev",
        username: "GamerOne",
      })
    );
    router.push("/");
  };

  if (isAuthenticated && user) {
    return (
      <Card className="w-full max-w-md rounded-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Already signed in</CardTitle>
          <CardDescription>
            You are currently signed in as{" "}
            <span className="font-medium text-foreground">{user.username}</span>{" "}
            ({user.email}).
          </CardDescription>
        </CardHeader>
        <CardFooter className="flex flex-col gap-2 sm:flex-row">
          <Button asChild className="w-full">
            <Link href="/">Go to Game List</Link>
          </Button>
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => dispatch(signOut())}
          >
            Sign out
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md rounded-xl">
      <CardHeader className="space-y-1 text-center">
        <div className="mx-auto mb-2 flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Gamepad2 className="size-5" />
        </div>
        <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
        <CardDescription>
          Enter your credentials to access your ArabGameList account
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
          <FormField
            id="signin-email"
            label="Email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <FormField
            id="signin-password"
            label="Password"
            type="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-muted-foreground cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="size-4 rounded border-input accent-primary"
              />
              <span>Remember me</span>
            </label>
            <Link
              href="/signup"
              className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Need an account?
            </Link>
          </div>

          <Button type="submit" className="w-full" disabled={submitting}>
            <LogIn className="size-4" />
            {submitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <div className="relative my-5">
          <Separator />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card px-2 text-xs uppercase text-muted-foreground">
            Or
          </span>
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleDemoSignIn}
        >
          Continue with Demo Account
        </Button>
      </CardContent>

      <CardFooter className="justify-center border-t pt-5 text-sm text-muted-foreground">
        <span>
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Sign up
          </Link>
        </span>
      </CardFooter>
    </Card>
  );
}
