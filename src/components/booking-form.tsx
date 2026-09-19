import { useState } from "react";
import { CalendarDays, Check, Clock3, Stethoscope, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

const times = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "03:30 PM", "05:00 PM"];

export function BookingForm() {
  const [time, setTime] = useState("10:30 AM");
  const [type, setType] = useState<"clinic" | "video">("clinic");
  const [confirmed, setConfirmed] = useState(false);
  return (
    <>
      <div className="glass-panel mx-auto max-w-4xl rounded-2xl p-5 sm:p-8">
        <div className="grid gap-6 md:grid-cols-2">
          <label className="space-y-2 text-sm font-semibold text-navy"><span className="flex items-center gap-2"><Stethoscope className="size-4 text-primary" />Dentist</span><select className="h-12 w-full rounded-lg border border-input bg-background px-3 font-normal text-foreground outline-none focus:ring-2 focus:ring-ring"><option>Dr. Emma Johnson</option><option>Dr. Michael Chen</option></select></label>
          <label className="space-y-2 text-sm font-semibold text-navy"><span className="flex items-center gap-2"><CalendarDays className="size-4 text-primary" />Date</span><input type="date" defaultValue="2026-09-24" min="2026-09-20" className="h-12 w-full rounded-lg border border-input bg-background px-3 font-normal text-foreground outline-none focus:ring-2 focus:ring-ring" /></label>
        </div>
        <div className="mt-7"><h3 className="flex items-center gap-2 text-sm font-semibold text-navy"><Clock3 className="size-4 text-primary" />Available time</h3><div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">{times.map((item) => <Button key={item} type="button" variant={time === item ? "default" : "outline"} className="h-11 px-2" onClick={() => setTime(item)}>{item}</Button>)}</div></div>
        <div className="mt-7"><h3 className="text-sm font-semibold text-navy">Appointment type</h3><div className="mt-3 grid grid-cols-2 gap-3">{([{ value: "clinic", label: "In-Clinic Visit", icon: Stethoscope }, { value: "video", label: "Video Consultation", icon: Video }] as const).map((option) => { const Icon = option.icon; const active = type === option.value; return <button key={option.value} type="button" onClick={() => setType(option.value)} className={`flex min-h-20 items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold transition-all ${active ? "border-primary bg-secondary text-secondary-foreground shadow-soft" : "border-border bg-background text-muted-foreground hover:border-primary"}`}><Icon className="size-5" />{option.label}</button>; })}</div></div>
        <div className="mt-8 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs text-muted-foreground">Consultation Fee</p><p className="font-display text-2xl font-semibold text-navy">$50</p></div><Button size="xl" onClick={() => setConfirmed(true)}>Confirm Booking <Check /></Button></div>
      </div>
      {confirmed && <div className="fixed inset-0 z-50 grid place-items-center bg-navy/45 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="confirmation-title" onClick={() => setConfirmed(false)}><div className="animate-scale-in w-full max-w-md rounded-2xl border border-border bg-background p-8 text-center shadow-soft" onClick={(event) => event.stopPropagation()}><div className="mx-auto grid size-16 place-items-center rounded-full bg-secondary text-primary"><Check className="size-8" /></div><h2 id="confirmation-title" className="mt-6 font-display text-2xl font-semibold text-navy">Appointment Confirmed!</h2><p className="mt-2 text-base leading-6 text-muted-foreground">Your appointment has been successfully booked.</p><div className="mt-5 rounded-xl bg-aqua-faint p-4 text-sm text-muted-foreground"><span className="font-semibold text-foreground">Dr. Emma Johnson</span><br />September 24 · {time}<br />{type === "clinic" ? "In-Clinic Visit" : "Video Consultation"}</div><Button onClick={() => setConfirmed(false)} className="mt-6 w-full" size="lg">Done</Button></div></div>}
    </>
  );
}