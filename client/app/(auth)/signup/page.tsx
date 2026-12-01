import type { Metadata } from "next";
import { FadeIn } from "@/components/animation/fade-in";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your ArabGameList account.",
};

export default function SignUpPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-muted/30 px-4 py-12 sm:px-6">
      <FadeIn className="flex w-full justify-center">
        <SignupForm />
      </FadeIn>
    </div>
  );
}
