"use client";

import React, { useEffect, useState } from "react";
import MaxWidthWrapper from "./max-width-wrapper";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { LogOut, User, Info, Menu, X } from "lucide-react";
import { getCurrentUserAction } from "@/lib/session-actions";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import ProfileCompletionBanner from "./profile-completion-banner";
import { ThemeToggle } from "./theme-toggle";
import { FableWordmark } from "./logo";
import { cn } from "@/lib/utils";

interface User {
  id: number;
  email: string;
}

function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    getCurrentUserAction()
      .then(
        (
          userData:
            | {
                id: number;
                role: string | null;
                email: string;
                emailVerified: Date | null;
                userType: "free" | "premium";
              }
            | null
            | undefined
        ) => {
          if (
            userData &&
            typeof userData.id === "number" &&
            typeof userData.email === "string"
          ) {
            setUser({ id: userData.id, email: userData.email });
          } else {
            setUser(null);
          }
        }
      )
      .catch((error) => {
        console.error("Failed to fetch user:", error);
        setUser(null);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });
      setUser(null);
      window.location.href = "/";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const getUserInitials = (email: string) => {
    return email.charAt(0).toUpperCase();
  };

  const navLinkClass =
    "text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground";

  return (
    <>
      {user && <ProfileCompletionBanner />}

      <header className="sticky inset-x-0 top-0 z-dropdown w-full bg-background/95 hairline-b backdrop-blur-sm">
        <MaxWidthWrapper>
          <div className="flex h-14 items-center justify-between">
            <Link href="/" className="flex items-center" aria-label="Fable home">
              <FableWordmark />
            </Link>

            <div className="hidden items-center gap-1 sm:flex">
              {isLoading ? (
                <div className="flex items-center gap-3" aria-hidden="true">
                  <div className="h-8 w-16 rounded-md bg-muted" />
                  <div className="h-8 w-8 rounded-full bg-muted" />
                </div>
              ) : user ? (
                <>
                  <Link className={cn(buttonVariants({ size: "sm", variant: "ghost" }), "text-muted-foreground")} href="/dashboard">
                    Dashboard
                  </Link>
                  <Link className={cn(buttonVariants({ size: "sm", variant: "ghost" }), "text-muted-foreground")} href="/help-center">
                    Help
                  </Link>
                  <Link className={cn(buttonVariants({ size: "sm", variant: "ghost" }), "text-muted-foreground")} href="/about">
                    About
                  </Link>
                  <ThemeToggle />
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-10 w-10 rounded-full p-0" aria-label="Account menu">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="" alt="" />
                          <AvatarFallback className="bg-primary text-xs text-primary-foreground">
                            {getUserInitials(user.email)}
                          </AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <div className="flex items-center justify-start gap-2 p-2">
                        <div className="flex flex-col space-y-1 leading-none">
                          <p className="text-sm font-medium">{user.email}</p>
                          <p className="text-xs text-muted-foreground">Free plan</p>
                        </div>
                      </div>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard" className="cursor-pointer">
                          <User className="mr-2 h-4 w-4" />
                          Dashboard
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/profile" className="cursor-pointer">
                          <User className="mr-2 h-4 w-4" />
                          Profile
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/about" className="cursor-pointer">
                          <Info className="mr-2 h-4 w-4" />
                          About
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="cursor-pointer text-destructive focus:text-destructive"
                        onClick={handleLogout}
                      >
                        <LogOut className="mr-2 h-4 w-4" />
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  <Link className={navLinkClass + " px-3 py-2"} href="/about">
                    About
                  </Link>
                  <Link className={navLinkClass + " px-3 py-2"} href="/pricing">
                    Pricing
                  </Link>
                  <Link className={navLinkClass + " px-3 py-2"} href="/help-center">
                    Help
                  </Link>
                  <ThemeToggle />
                  <Link className={buttonVariants({ size: "sm", variant: "ghost" })} href="/sign-in">
                    Sign in
                  </Link>
                  <Link className={buttonVariants({ size: "sm" })} href="/sign-up">
                    Create account
                  </Link>
                </>
              )}
            </div>

            <div className="flex items-center gap-1 sm:hidden">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>

          {menuOpen ? (
            <nav id="mobile-nav" className="flex flex-col gap-1 pb-4 sm:hidden">
              {user ? (
                <>
                  <Link className="rounded-md px-3 py-3 text-sm" href="/dashboard" onClick={() => setMenuOpen(false)}>
                    Dashboard
                  </Link>
                  <Link className="rounded-md px-3 py-3 text-sm" href="/help-center" onClick={() => setMenuOpen(false)}>
                    Help
                  </Link>
                  <Link className="rounded-md px-3 py-3 text-sm" href="/about" onClick={() => setMenuOpen(false)}>
                    About
                  </Link>
                  <Link className="rounded-md px-3 py-3 text-sm" href="/profile" onClick={() => setMenuOpen(false)}>
                    Profile
                  </Link>
                  <button
                    type="button"
                    className="rounded-md px-3 py-3 text-left text-sm text-destructive"
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link className="rounded-md px-3 py-3 text-sm" href="/about" onClick={() => setMenuOpen(false)}>
                    About
                  </Link>
                  <Link className="rounded-md px-3 py-3 text-sm" href="/pricing" onClick={() => setMenuOpen(false)}>
                    Pricing
                  </Link>
                  <Link className="rounded-md px-3 py-3 text-sm" href="/help-center" onClick={() => setMenuOpen(false)}>
                    Help
                  </Link>
                  <Link className="rounded-md px-3 py-3 text-sm" href="/sign-in" onClick={() => setMenuOpen(false)}>
                    Sign in
                  </Link>
                  <Link
                    className={cn(buttonVariants(), "mt-2")}
                    href="/sign-up"
                    onClick={() => setMenuOpen(false)}
                  >
                    Create account
                  </Link>
                </>
              )}
            </nav>
          ) : null}
        </MaxWidthWrapper>
      </header>
    </>
  );
}

export default Navbar;
