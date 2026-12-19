import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { MapPin, CalendarDays, Plus } from "lucide-react"
import { Icon } from "@iconify/react"
import adobeLogo from "@iconify-icons/logos/adobe-icon"

export function Conferences() {
  const [open, setOpen] = useState(false)
  return (
    <section id="conferences" aria-labelledby="conferences-title" className="px-6 pb-16 lg:px-0">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="conferences-list" className="group flex w-full items-center justify-between gap-3 rounded-[18px] bg-card px-4 py-4 text-left">
        <h2 id="conferences-title" className="text-[15px] font-medium text-foreground">Conferences</h2>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[6px] bg-[#8b5cf6] text-white shadow-[0_6px_14px_-6px_rgba(139,92,246,0.9)] transition-transform duration-300 group-aria-expanded:scale-110">
          <Plus className="h-4 w-4 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="conferences-list"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            className="overflow-hidden"
          >
      <ol className="mt-3 space-y-3">
        <li className="rounded-[22px] bg-card p-4">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[14px] bg-[#ffffff] shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
              <img src="https://www.google.com/s2/favicons?domain=aws.amazon.com&sz=128" alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-[6px] object-contain" onError={(e) => { e.currentTarget.hidden = true }} />
            </span>
            <div className="min-w-0">
              <h3 className="text-[16px] font-medium text-foreground">AWS re:Invent 2025</h3>
              <p className="mt-0.5 text-[13px] text-muted-foreground">Amazon Web Services</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-subtle">
                <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> Dec 2025</span>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Las Vegas, USA</span>
              </p>
            </div>
          </div>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[14px] leading-[21px] text-muted-foreground marker:text-[#ff9900]">
            <li>Watched the keynotes on agentic AI and the next wave of cloud infrastructure</li>
            <li>Joined hands-on builder sessions and explored the Expo floor</li>
            <li>Connected with builders and AWS community leaders from around the world</li>
          </ul>
        </li>
        <li className="rounded-[22px] bg-card p-4">
          <div className="flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[14px] bg-[#ffffff] shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
              <Icon icon={adobeLogo} height={26} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="text-[16px] font-medium text-foreground">Adobe Education Summit 2026</h3>
              <p className="mt-0.5 text-[13px] text-muted-foreground">Adobe</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-subtle">
                <span className="flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> Oct 2026</span>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Adobe HQ, Noida, India</span>
              </p>
            </div>
          </div>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[14px] leading-[21px] text-muted-foreground marker:text-[#eb1000]">
            <li>Selected as one of 300 invitees to Adobe HQ, out of nearly 19,000 applicants</li>
            <li>Explored hands-on creative experiences around the Adobe campus</li>
            <li>Heard candid perspectives on the future of creativity, AI and careers</li>
            <li>Took part in an interactive creative experience</li>
            <li>Met Adobe team members and students from across the community through structured networking</li>
          </ul>
        </li>
      </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
