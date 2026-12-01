import type { Metadata } from "next";
import { FadeIn } from "@/components/animation/fade-in";
import { SigninForm } from "./signin-form";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to manage your ArabGameList collection.",
};

export default function SignInPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-muted/30 px-4 py-12 sm:px-6">
      <FadeIn className="flex w-full justify-center">
        <SigninForm />
      </FadeIn>
    </div>
  );
}
