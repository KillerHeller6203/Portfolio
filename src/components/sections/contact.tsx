import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-6 pt-28">
      <Card className="flex flex-col items-start justify-between gap-6 bg-muted/40 p-8 sm:p-14 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Have a role or an idea?</h2>
          <p className="mt-2.5 text-[17px] text-muted-foreground">
            I reply within a day. {site.location}.
          </p>
        </div>
        <Button asChild size="lg" variant="accent">
          <a href={`mailto:${site.links.email}`}>
            Say hello <ArrowRight />
          </a>
        </Button>
      </Card>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col justify-between gap-3 px-6 py-12 text-sm text-muted-foreground sm:flex-row">
      <p>© 2026 {site.name}</p>
      <div className="flex gap-5">
        <a
          href={site.links.github}
          target="_blank"
          rel="noreferrer"
          className="hover:text-foreground"
        >
          GitHub
        </a>
        <a
          href={site.links.linkedin}
          target="_blank"
          rel="noreferrer"
          className="hover:text-foreground"
        >
          LinkedIn
        </a>
        <a href={`mailto:${site.links.email}`} className="hover:text-foreground">
          Email
        </a>
      </div>
    </footer>
  );
}
