"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import MaxWidthWrapper from "./max-width-wrapper";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { LogOut, User, Info, Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import ProfileCompletionBanner from "./profile-completion-banner";
import { ThemeToggle } from "./theme-toggle";
import { FableWordmark } from "./logo";
import { cn } from "@/lib/utils";

interface NavbarUser {
  id: number;
  email: string;
}

interface NavbarProps {
  user: NavbarUser | null;
  profileIncomplete: boolean;
}

function Navbar({ user, profileIncomplete }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isDocumentView =
    pathname.startsWith("/dashboard/") && pathname !== "/dashboard";

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {user && !isDocumentView && (
        <ProfileCompletionBanner incomplete={profileIncomplete} />
      )}

      <header className="sticky inset-x-0 top-0 z-dropdown w-full bg-background/95 hairline-b backdrop-blur-sm">
        <MaxWidthWrapper>
          <div className="flex h-14 items-center justify-between">
            <Link href="/" className="flex items-center" aria-label="Fable home">
              <FableWordmark />
            </Link>

            <div className="hidden items-center gap-1 sm:flex">
              {user ? (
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
                      <Button variant="ghost" className="h-11 w-11 rounded-full p-0" aria-label="Account menu">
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
              <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open menu"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[min(100%,20rem)]">
                  <SheetHeader>
                    <SheetTitle>Menu</SheetTitle>
                    <SheetDescription>
                      Navigate Fable and manage your account.
                    </SheetDescription>
                  </SheetHeader>
                  <nav className="mt-6 flex flex-col gap-1">
                    {user ? (
                      <>
                        <Link className="rounded-md px-3 py-3 text-sm hover:bg-accent" href="/dashboard" onClick={closeMenu}>
                          Dashboard
                        </Link>
                        <Link className="rounded-md px-3 py-3 text-sm hover:bg-accent" href="/help-center" onClick={closeMenu}>
                          Help
                        </Link>
                        <Link className="rounded-md px-3 py-3 text-sm hover:bg-accent" href="/about" onClick={closeMenu}>
                          About
                        </Link>
                        <Link className="rounded-md px-3 py-3 text-sm hover:bg-accent" href="/profile" onClick={closeMenu}>
                          Profile
                        </Link>
                        <Button
                          type="button"
                          variant="ghost"
                          className="justify-start px-3 text-destructive hover:text-destructive"
                          onClick={handleLogout}
                        >
                          Log out
                        </Button>
                      </>
                    ) : (
                      <>
                        <Link className="rounded-md px-3 py-3 text-sm hover:bg-accent" href="/about" onClick={closeMenu}>
                          About
                        </Link>
                        <Link className="rounded-md px-3 py-3 text-sm hover:bg-accent" href="/pricing" onClick={closeMenu}>
                          Pricing
                        </Link>
                        <Link className="rounded-md px-3 py-3 text-sm hover:bg-accent" href="/help-center" onClick={closeMenu}>
                          Help
                        </Link>
                        <Link className="rounded-md px-3 py-3 text-sm hover:bg-accent" href="/sign-in" onClick={closeMenu}>
                          Sign in
                        </Link>
                        <Button asChild className="mt-2">
                          <Link href="/sign-up" onClick={closeMenu}>
                            Create account
                          </Link>
                        </Button>
                      </>
                    )}
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </MaxWidthWrapper>
      </header>
    </>
  );
}

export default Navbar;
