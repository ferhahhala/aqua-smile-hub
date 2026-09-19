import { createFileRoute } from "@tanstack/react-router";
import { BookingForm } from "@/components/booking-form";
import { PageIntro, SiteShell } from "@/components/site-shell";

export const Route = createFileRoute("/booking")({
  head: () => ({ meta: [
    { title: "Book an Appointment — SmileCare" }, { name: "description", content: "Choose your dentist, date and appointment time at SmileCare." },
    { property: "og:title", content: "Book an Appointment — SmileCare" }, { property: "og:description", content: "Reserve a convenient dental appointment in moments." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}), component: BookingPage,
});

function BookingPage() { return <SiteShell><PageIntro eyebrow="Book your visit" title="Your healthiest smile starts here" copy="Select what works best for you. We'll take care of the rest." /><section className="px-4 py-12 sm:px-6 sm:py-16"><BookingForm /></section></SiteShell>; }