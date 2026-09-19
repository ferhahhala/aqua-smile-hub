import { Link } from "@tanstack/react-router";
import { HeartPulse, Mail, Menu, Phone, Sparkles, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

const nav = [
  { label: "Home", to: "/" as const },
  { label: "Services", to: "/services" as const },
  { label: "Dentists", to: "/dentists" as const },
  { label: "Contact", to: "/contact" as const },
];

export function Brand() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="SmileCare home">
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-soft">
        <Sparkles className="size-4.5" />
      </span>
      <span className="font-display text-xl font-semibold text-navy">Smile<span className="text-primary">Care</span></span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto grid h-18 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <Brand />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {nav.map((item) => (
            <Link key={item.to} to={item.to} activeOptions={{ exact: item.to === "/" }} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary [&.active]:text-primary">
              {item.label}
            </Link>
          ))}
          <Button asChild size="lg"><Link to="/booking">Book Appointment</Link></Button>
        </nav>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="animate-fade-in border-t border-border bg-background px-4 py-4 md:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {nav.map((item) => <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-secondary">{item.label}</Link>)}
            <Button asChild className="mt-2"><Link to="/booking" onClick={() => setOpen(false)}>Book Appointment</Link></Button>
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-aqua-faint">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div><Brand /><p className="mt-4 text-sm text-muted-foreground">Healthy Smile, Happy Life.</p></div>
        <div><h3 className="text-sm font-semibold text-navy">Explore</h3><div className="mt-4 grid grid-cols-2 gap-3 text-sm text-muted-foreground">{nav.map((item) => <Link key={item.to} to={item.to} className="hover:text-primary">{item.label}</Link>)}</div></div>
        <div><h3 className="text-sm font-semibold text-navy">Contact</h3><div className="mt-4 space-y-3 text-sm text-muted-foreground"><a href="tel:+1234567890" className="flex items-center gap-2 hover:text-primary"><Phone className="size-4" />+1 234 567 890</a><a href="mailto:hello@smilecare.com" className="flex items-center gap-2 hover:text-primary"><Mail className="size-4" />hello@smilecare.com</a></div></div>
      </div>
      <div className="border-t border-border/70 py-5 text-center text-xs text-muted-foreground">© 2026 SmileCare Dental Clinic. All rights reserved.</div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-background"><Header /><main>{children}</main><Footer /></div>;
}

export function PageIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return <section className="bg-aqua-faint px-4 py-16 text-center sm:px-6 sm:py-20"><div className="mx-auto max-w-3xl animate-rise"><span className="inline-flex items-center gap-2 text-xs font-semibold uppercase text-primary"><HeartPulse className="size-4" />{eyebrow}</span><h1 className="mt-4 text-4xl font-semibold leading-tight text-navy sm:text-5xl">{title}</h1><p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{copy}</p></div></section>;
}