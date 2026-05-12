import { SITE } from "@/lib/site";

export function EmergencyBar() {
  return (
    <div className="bg-emergency text-emergency-foreground py-2 overflow-hidden">
      <div className="animate-marquee whitespace-nowrap flex gap-12 font-medium text-xs uppercase tracking-widest">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="flex gap-12 px-6">
            <span>● 24/7 Emergency Plumbers on call across Joburg & Pretoria</span>
            <span>● Burst pipe? Call now {SITE.phoneDisplay}</span>
            <span>● Licensed PIRB technicians ready to dispatch</span>
            <span>● Average response under 60 minutes</span>
          </div>
        ))}
      </div>
    </div>
  );
}
