"use client";

import { SignInButton, SignUpButton, useAuth } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

/*
 * Client-side so the landing page itself can be served as static HTML.
 * Visitors see the sign-up buttons straight away; once Clerk has loaded and
 * finds a session, they are swapped for a link to the chats.
 */
export function AuthActions() {
  const { isSignedIn } = useAuth();

  return (
    <div className="flex flex-col items-stretch justify-center gap-3 min-[420px]:flex-row min-[420px]:items-center">
      {isSignedIn ? (
        <Button size="lg" className="h-12 px-7 text-base" asChild>
          <Link href="/dashboard">
            Open your chats
            <ArrowRight aria-hidden />
          </Link>
        </Button>
      ) : (
        <>
          <SignUpButton mode="modal">
            <Button size="lg" className="h-12 px-7 text-base">
              Create an account
              <ArrowRight aria-hidden />
            </Button>
          </SignUpButton>
          <SignInButton mode="modal">
            <Button size="lg" variant="outline" className="h-12 px-7 text-base">
              Sign in
            </Button>
          </SignInButton>
        </>
      )}
    </div>
  );
}
