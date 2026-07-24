import Link from "next/link";
import { Globe, Link2, Sparkles } from "lucide-react";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Demo", href: "#demo" },
    { label: "Pricing", href: "#pricing" },
    { label: "Open Studio", href: "/app" },
  ],
  Company: [
    { label: "History", href: "#history" },
    { label: "FAQ", href: "#faq" },
    { label: "Sign in", href: "/sign-in" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
} as const;

export function Footer() {
  return (
    <footer className="relative border-t border-border/60 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="font-display inline-flex items-center gap-2 text-lg font-bold"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Sparkles className="h-4 w-4" aria-hidden />
              </span>
              ComicVerse
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Chat becomes comics. A loving recreation of Microsoft Comic Chat for
              creators in 2026.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Website"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                aria-label="Link"
              >
                <Link2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          {(Object.entries(FOOTER_LINKS) as [keyof typeof FOOTER_LINKS, typeof FOOTER_LINKS[keyof typeof FOOTER_LINKS]][]).map(
            ([group, links]) => (
              <div key={group}>
                <h3 className="font-display text-sm font-semibold">{group}</h3>
                <ul className="mt-4 space-y-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground transition hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )
          )}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ComicVerse. Inspired by Microsoft Comic Chat
            (1996).
          </p>
          <p className="text-xs text-muted-foreground">
            Built with ink, cyan, and coral.
          </p>
        </div>
      </div>
    </footer>
  );
}
