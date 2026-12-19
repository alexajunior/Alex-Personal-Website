import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Plus } from "lucide-react"

export function Writing() {
  const [open, setOpen] = useState(false)
  return (
    <section id="writing" aria-labelledby="writing-title" className="px-6 pb-16 lg:px-0">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="writing-list" className="group flex w-full items-center justify-between gap-3 rounded-[18px] bg-card px-4 py-4 text-left">
        <h2 id="writing-title" className="text-[15px] font-medium text-foreground">Writing</h2>
        <span className="grid h-8 w-12 shrink-0 place-items-center rounded-full bg-[#e5484d] text-white shadow-[0_6px_14px_-6px_rgba(229,72,77,0.9)] transition-transform duration-300 group-aria-expanded:scale-110">
          <Plus className="h-4 w-4 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="writing-list"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            className="overflow-hidden"
          >
      <ul className="mt-3 px-1">
        <li>
          <a href="#writing" className="flex min-h-[52px] items-center gap-3 py-2 text-[15px]">
            <span className="text-foreground">The first 100 members matter most</span>
            <span className="h-px flex-1 bg-border" />
            <span className="flex shrink-0 flex-col items-center gap-[2px] rounded-[5px] bg-[#1a1a1a] px-[3px] py-[3px] shadow-[0_2px_6px_rgba(0,0,0,0.2)]" aria-hidden="true">
              <span className="h-[5px] w-[5px] rounded-full bg-[#5a1f1f]" />
              <span className="h-[5px] w-[5px] animate-pulse rounded-full bg-[#ffc531] shadow-[0_0_6px_2px_rgba(255,197,49,0.75)]" />
              <span className="h-[5px] w-[5px] rounded-full bg-[#1f4a2c]" />
            </span>
            <span className="shrink-0 text-muted-foreground">Coming soon</span>
          </a>
        </li>
        <li>
          <a href="#writing" className="flex min-h-[52px] items-center gap-3 py-2 text-[15px]">
            <span className="text-foreground">Turning members into champions</span>
            <span className="h-px flex-1 bg-border" />
            <span className="flex shrink-0 flex-col items-center gap-[2px] rounded-[5px] bg-[#1a1a1a] px-[3px] py-[3px] shadow-[0_2px_6px_rgba(0,0,0,0.2)]" aria-hidden="true">
              <span className="h-[5px] w-[5px] rounded-full bg-[#5a1f1f]" />
              <span className="h-[5px] w-[5px] animate-pulse rounded-full bg-[#ffc531] shadow-[0_0_6px_2px_rgba(255,197,49,0.75)]" />
              <span className="h-[5px] w-[5px] rounded-full bg-[#1f4a2c]" />
            </span>
            <span className="shrink-0 text-muted-foreground">Coming soon</span>
          </a>
        </li>
      </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
