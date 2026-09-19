import { createFileRoute } from "@tanstack/react-router";
import { ServicesGrid } from "@/components/home-content";
import { PageIntro, SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/services/")({
  head: () => ({ meta: [
    { title: "Dental Services — SmileCare" }, { name: "description", content: "Explore gentle preventive, cosmetic, implant and orthodontic dental care." },
    { property: "og:title", content: "Dental Services — SmileCare" }, { property: "og:description", content: "Modern treatment options designed around your comfort." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: ServicesPage,
});

function ServicesPage() { return <SiteShell><PageIntro eyebrow="Services" title="Care that feels refreshingly simple" copy="Clear recommendations, gentle techniques and modern technology for every stage of your smile." /><section className="px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><ServicesGrid /></div></section></SiteShell>; }