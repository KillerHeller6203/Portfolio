import { ArrowRight, Mail, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl mt-28 px-6">
      <Card className="flex flex-col items-start justify-between gap-6 bg-muted/40 p-8 sm:p-14 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Have a role or an idea?</h2>
          <p className="mt-2.5 text-[17px] text-muted-foreground">
            I reply within a day. {site.location}.
          </p>
          <div className="mt-5 flex flex-col gap-2 text-[15px] sm:flex-row sm:gap-6">
            <a
              href={`mailto:${site.links.email}`}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Mail className="size-4" /> {site.links.email}
            </a>
            <a
              href={`tel:${site.links.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Phone className="size-4" /> {site.links.phone}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" variant="accent">
            <a href={`mailto:${site.links.email}`}>
              Say hello <ArrowRight />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`tel:${site.links.phone.replace(/\s/g, "")}`}>
              <Phone /> Call me
            </a>
          </Button>
        </div>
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
