"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Gamepad2, UserPlus } from "lucide-react";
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
import { useAppDispatch, useAppSelector } from "@/hooks/use-redux";
import { signOut, signUpSuccess } from "@/store/slices/authSlice";
import {
  extractZodFieldErrors,
  signUpSchema,
  type SignUpInput,
} from "@/validations/auth";

export function SignupForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof SignUpInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const parsed = signUpSchema.safeParse({
      username,
      email,
      password,
      confirmPassword,
    });

    if (!parsed.success) {
      setErrors(extractZodFieldErrors(parsed.error));
      setSubmitting(false);
      return;
    }

    setErrors({});
    dispatch(
      signUpSuccess({
        username: parsed.data.username,
        email: parsed.data.email,
      })
    );
    setSubmitting(false);
    router.push("/");
  };

  if (isAuthenticated && user) {
    return (
      <Card className="w-full max-w-md rounded-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Account active</CardTitle>
          <CardDescription>
            You are signed in as{" "}
            <span className="font-medium text-foreground">{user.username}</span>.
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
        <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
        <CardDescription>
          Join ArabGameList to track your backlog, ratings, and playtime
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
          <FormField
            id="signup-username"
            label="Username"
            type="text"
            placeholder="gamer_handle"
            autoComplete="username"
            hint="3–24 chars"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={errors.username}
          />

          <FormField
            id="signup-email"
            label="Email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />

          <FormField
            id="signup-password"
            label="Password"
            type="password"
            placeholder="At least 6 characters"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />

          <FormField
            id="signup-confirm-password"
            label="Confirm password"
            type="password"
            placeholder="Re-enter your password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            error={errors.confirmPassword}
          />

          <Button type="submit" className="mt-1 w-full" disabled={submitting}>
            <UserPlus className="size-4" />
            {submitting ? "Creating account..." : "Create account"}
          </Button>
        </form>
      </CardContent>

      <CardFooter className="justify-center border-t pt-5 text-sm text-muted-foreground">
        <span>
          Already have an account?{" "}
          <Link
            href="/signin"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Sign in
          </Link>
        </span>
      </CardFooter>
    </Card>
  );
}
