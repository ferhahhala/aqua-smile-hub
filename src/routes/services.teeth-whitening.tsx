import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Clock3, Sparkles, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/site-shell";
import whiteningImage from "@/assets/teeth-whitening.jpg";

export const Route = createFileRoute("/services/teeth-whitening")({
  head: () => ({ meta: [
    { title: "Teeth Whitening — SmileCare" }, { name: "description", content: "Safe, professional teeth whitening with instant visible results." },
    { property: "og:title", content: "Teeth Whitening — SmileCare" }, { property: "og:description", content: "A brighter, naturally confident smile in as little as one visit." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: WhiteningPage,
});

const facts = [{ label: "Duration", value: "45–60 mins", icon: Clock3 }, { label: "Sessions", value: "1–2", icon: Sparkles }, { label: "Results", value: "Instant", icon: WandSparkles }];
function WhiteningPage() { return <SiteShell><section className="px-4 py-10 sm:px-6 sm:py-16 lg:px-8"><div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center"><div className="overflow-hidden rounded-2xl shadow-soft"><img src={whiteningImage} alt="Professional teeth whitening consultation" width={1408} height={1056} className="aspect-[4/3] h-full w-full object-cover" /></div><div className="animate-rise"><span className="text-xs font-semibold uppercase text-primary">Cosmetic dentistry</span><h1 className="mt-3 text-4xl font-semibold text-navy sm:text-5xl">Teeth Whitening</h1><p className="mt-3 font-display text-xl text-primary">Brighter Smile, Greater Confidence</p><p className="mt-5 leading-7 text-muted-foreground">Our professional whitening treatment safely lifts stubborn stains while protecting your enamel for a bright, natural result.</p><div className="mt-7 grid grid-cols-3 gap-2">{facts.map(({ label, value, icon: Icon }) => <div key={label} className="rounded-xl bg-aqua-faint p-3 text-center"><Icon className="mx-auto size-5 text-primary" /><p className="mt-2 text-xs text-muted-foreground">{label}</p><p className="mt-1 text-sm font-semibold text-navy">{value}</p></div>)}</div><div className="mt-7 rounded-xl border border-border bg-card p-5"><p className="text-xs text-muted-foreground">Price</p><p className="mt-1 font-display text-2xl font-semibold text-navy">Starting from $150</p></div><div className="mt-7 space-y-3">{["Safe & Painless", "Instant Visible Results", "Boosts Confidence"].map((benefit) => <div key={benefit} className="flex items-center gap-3 text-sm font-medium"><span className="grid size-6 place-items-center rounded-full bg-secondary text-primary"><Check className="size-3.5" /></span>{benefit}</div>)}</div><Button asChild size="xl" className="mt-8 w-full sm:w-auto"><Link to="/booking">Book This Treatment</Link></Button></div></div></section></SiteShell>; }