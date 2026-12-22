"use client";

import { SignInButton, UserButton } from "@clerk/nextjs";
import { Authenticated, Unauthenticated } from "convex/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";

const sections = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#security", label: "Security" },
];

function Header() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-medium uppercase tracking-widest">
          Beam
        </Link>

        {!isDashboard && (
          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center gap-6 text-sm text-muted-foreground">
              {sections.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex items-center gap-2">
          <Authenticated>
            {!isDashboard && (
              <Button variant="outline" asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            )}
            <UserButton />
          </Authenticated>

          <Unauthenticated>
            <SignInButton
              mode="modal"
              forceRedirectUrl="/dashboard"
              signUpForceRedirectUrl="/dashboard"
            >
              <Button variant="outline">Sign In</Button>
            </SignInButton>
          </Unauthenticated>
        </div>
      </div>
    </header>
  );
}

export default Header;
