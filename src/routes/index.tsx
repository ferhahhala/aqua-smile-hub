import { createFileRoute } from "@tanstack/react-router";
import { HomeContent } from "@/components/home-content";
import { SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "SmileCare — Modern Dental Care" },
    { name: "description", content: "Comfortable, modern dental care for a healthy, confident smile." },
    { property: "og:title", content: "SmileCare — Modern Dental Care" },
    { property: "og:description", content: "Comfortable, modern dental care for a healthy, confident smile." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: Index,
});

function Index() {
  return <SiteShell><HomeContent /></SiteShell>;
}
