import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

const nav = [
  { href: "/#work", label: "Ruxip" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [first, rest] = site.domain.split(/\.(.+)/);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-[17px] font-bold tracking-tight">
          {first}
          <span className="text-primary">.{rest}</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hidden rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground lg:block"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
          <Button asChild size="sm">
            <a href={site.links.resume} target="_blank" rel="noreferrer">
              Résumé
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
