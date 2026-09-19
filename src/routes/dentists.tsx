import { createFileRoute } from "@tanstack/react-router";
import { DentistCard } from "@/components/home-content";
import { PageIntro, SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/dentists")({
  head: () => ({ meta: [
    { title: "Our Dentists — SmileCare" }, { name: "description", content: "Meet SmileCare's experienced and approachable dental team." },
    { property: "og:title", content: "Our Dentists — SmileCare" }, { property: "og:description", content: "Experienced dentists committed to comfortable, personal care." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: DentistsPage,
});

function DentistsPage() { return <SiteShell><PageIntro eyebrow="Our team" title="Expertise with a gentle touch" copy="You deserve care from someone who listens, explains and helps you feel completely at ease." /><section className="px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-6xl"><DentistCard /></div></section></SiteShell>; }