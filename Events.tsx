import { CalendarDays, MapPin, Users, Hammer } from "lucide-react"

export function Events() {
  return (
    <section id="events" aria-labelledby="events-title" className="px-6 pb-16 lg:px-0">
      <div className="flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-[#f5c84c] text-[#5a4410]"><CalendarDays className="h-4 w-4" /></span>
        <h2 id="events-title" className="text-[15px] font-medium text-foreground">Events</h2>
      </div>
      <ol className="mt-5 space-y-3">
        <li className="rounded-[22px] bg-card p-4">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[14px] bg-[#ffffff] shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
              <img src="https://www.google.com/s2/favicons?domain=mlh.io&sz=128" alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-[6px] object-contain" onError={(e) => { e.currentTarget.hidden = true }} />
            </span>
            <div className="min-w-0">
              <h3 className="text-[16px] font-medium text-foreground">Hacktoberfest Hack Day Delhi × Braveon AI</h3>
              <p className="mt-0.5 text-[13px] text-muted-foreground">Host · with Major League Hacking</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-subtle">
                <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> Oct 2026</span>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Delhi, India</span>
              </p>
            </div>
          </div>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[14px] leading-[21px] text-muted-foreground marker:text-[#ff7a59]">
            <li>Hosted the event with the support of Major League Hacking</li>
            <li>Helped young builders make their first contribution to open source</li>
          </ul>
          <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1.5 text-[13px] font-medium text-foreground">
            <Users className="h-3.5 w-3.5 text-accent" /> 200+ registrations
          </p>
        </li>
        <li className="rounded-[22px] bg-card p-4">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[14px] bg-[#ffffff] shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
              <img src="https://www.google.com/s2/favicons?domain=stripe.com&sz=128" alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-[6px] object-contain" onError={(e) => { e.currentTarget.hidden = true }} />
            </span>
            <div className="min-w-0">
              <h3 className="text-[16px] font-medium text-foreground">Make it count · Stripe × The Product Folks</h3>
              <p className="mt-0.5 text-[13px] text-muted-foreground">AI-native product hackathon</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-subtle">
                <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> Dec 12, 2026</span>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Gurugram, India</span>
              </p>
            </div>
          </div>
          <div className="mt-4 rounded-[16px] bg-background p-3.5">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.04em] text-[#635bff] uppercase"><Hammer className="h-3.5 w-3.5" /> What I built</p>
            <h4 className="mt-1.5 text-[15px] font-medium text-foreground">A trust &amp; usage-billing firewall for AI services</h4>
            <p className="mt-1 text-[14px] leading-[21px] text-muted-foreground">It checks sample clinical coding outputs against deterministic ICD-10, CPT, PII and latency rules before sending verified usage to Stripe.</p>
          </div>
        </li>
        <li className="rounded-[22px] bg-card p-4">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[14px] bg-[#ffffff] shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
              <img src="https://www.google.com/s2/favicons?domain=claude.ai&sz=128" alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-[6px] object-contain" onError={(e) => { e.currentTarget.hidden = true }} />
            </span>
            <div className="min-w-0">
              <h3 className="text-[16px] font-medium text-foreground">New Delhi · Fable 5.2 Build Day</h3>
              <p className="mt-0.5 text-[13px] text-muted-foreground">Claude Community Events · supported by Anthropic</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-subtle">
                <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> Dec 15, 2026</span>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Gurugram, India</span>
              </p>
            </div>
          </div>
          <div className="mt-4 rounded-[16px] bg-background p-3.5">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.04em] text-[#d97757] uppercase"><Hammer className="h-3.5 w-3.5" /> What I built</p>
            <h4 className="mt-1.5 text-[15px] font-medium text-foreground">An AI CFO for families living apart</h4>
            <p className="mt-1 text-[14px] leading-[21px] text-muted-foreground">More than two credit cards? Ever missed a payment? There’s no single app that brings together everything a family has to pay — school fees, electricity bills, cards.</p>
            <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[14px] leading-[21px] text-muted-foreground marker:text-[#d97757]">
              <li>Connects to Gmail, WhatsApp and more to detect upcoming payments</li>
              <li>Shows everything you owe on one dashboard</li>
              <li>Lets you pay in your local currency</li>
            </ul>
          </div>
        </li>
      </ol>
    </section>
  )
}
