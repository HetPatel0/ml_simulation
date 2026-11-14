"use client";

import * as React from "react";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";

import { ModeToggle } from "@/components/theme/mode-toggle";

import { cn } from "@/lib/utils";

import Logo from "./logo";

type MenuItem = {
  label: string;
  href: string;
};

const MENU_ITEMS: MenuItem[] = [
  { label: "Learn", href: "/learn" },
  { label: "Simulations", href: "/simulations" },
  { label: "Cheatsheets", href: "/cheatsheets" },
  { label: "Resources", href: "/resources" },
  { label: "Model Comparison", href: "/model-comparison" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Left: Logo */}
        <div className="md:justify-self-start md:pl-12">
          <Logo />
        </div>

        {/* Center: Desktop Nav */}
        <ul className="hidden items-center justify-center gap-8 text-sm text-muted-foreground md:flex">
          {MENU_ITEMS.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                scroll={true}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-sm transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  isActive(item.href)
                    ? "text-primary after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:bg-primary"
                    : "text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 md:justify-self-end">
          {/* Desktop Theme Toggle */}
          <div className="hidden md:flex">
            <ModeToggle variant="ghost" />
          </div>

          {/* Mobile Menu */}
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger
              aria-label={isOpen ? "Close menu" : "Open menu"}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </DialogTrigger>
            <DialogBackdrop className="fixed inset-0 z-100 size-full bg-black/20 backdrop-blur-[2px]" />
            <DialogContent
              initialFocus="a[href]"
              className="fixed top-14 right-3 bottom-auto left-auto z-100 m-0 max-h-[calc(100dvh-4rem)] w-72 overflow-y-auto rounded-xl border border-border bg-background p-2 shadow-lg outline-none"
            >
              <DialogTitle className="sr-only">Site menu</DialogTitle>
              <ul className="space-y-1 text-sm">
                {MENU_ITEMS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      scroll={true}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "block rounded-md px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                        isActive(item.href)
                          ? "font-medium text-primary"
                          : "text-muted-foreground hover:text-primary hover:bg-muted/40",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3 border-t pt-3">
                <ModeToggle variant="ghost" />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </nav>
    </header>
  );
}
