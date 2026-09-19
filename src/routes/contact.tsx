import { createFileRoute } from "@tanstack/react-router";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact SmileCare" }, { name: "description", content: "Contact SmileCare for friendly help with your next dental visit." },
    { property: "og:title", content: "Contact SmileCare" }, { property: "og:description", content: "Our friendly team is ready to help with your dental care." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: ContactPage,
});

const contacts = [{ icon: Phone, label: "Call us", value: "+1 234 567 890" }, { icon: Mail, label: "Email us", value: "hello@smilecare.com" }, { icon: MapPin, label: "Visit us", value: "125 Bright Avenue, New York" }, { icon: Clock3, label: "Opening hours", value: "Mon–Sat, 8:00 AM–6:00 PM" }];
function ContactPage() { return <SiteShell><PageIntro eyebrow="Contact" title="We're here to help you smile" copy="Have a question before your visit? Reach out and our friendly team will be happy to help." /><section className="px-4 py-16 sm:px-6"><div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">{contacts.map(({ icon: Icon, label, value }) => <div key={label} className="rounded-2xl border border-border bg-card p-6 shadow-soft"><Icon className="size-6 text-primary" /><h2 className="mt-5 text-lg font-semibold text-navy">{label}</h2><p className="mt-1 text-sm text-muted-foreground">{value}</p></div>)}</div><div className="mx-auto mt-10 max-w-2xl text-center"><Button asChild size="xl"><a href="mailto:hello@smilecare.com">Send us a message</a></Button></div></section></SiteShell>; }