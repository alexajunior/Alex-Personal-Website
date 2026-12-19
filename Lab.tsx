import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Plus } from "lucide-react"
import Avatar from "@winkfold/avatars"

export function Lab() {
  const [open, setOpen] = useState(false)
  return (
    <section id="built" aria-labelledby="lab-title" className="px-6 pb-16 lg:px-0">
      <div className="mb-10 h-px bg-border" />
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="lab-list" className="group flex w-full items-center justify-between gap-3 rounded-[18px] bg-card px-4 py-4 text-left">
        <h2 id="lab-title" className="text-[15px] font-medium text-foreground">More things I’ve built</h2>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#ff7a59] text-white shadow-[0_6px_14px_-6px_rgba(255,122,89,0.9)] transition-transform duration-300 group-aria-expanded:scale-110">
          <Plus className="h-4 w-4 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="lab-list"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
            className="overflow-hidden"
          >
      <ul className="mt-3 space-y-3">
        <li>
          <a href="https://github.com/alexajunior" target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-[22px] bg-[linear-gradient(120deg,rgba(255,120,80,0.14),rgba(255,196,90,0.10)_45%,rgba(63,191,111,0.08))] p-4 transition-transform duration-300 active:scale-[0.98] lg:hover:-translate-y-0.5">
            <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-visible rounded-[14px] bg-[linear-gradient(145deg,#ffe1cc,#ffc59e)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">
              <svg viewBox="0 0 48 48" className="h-11 w-11 animate-[dragonBob_2.4s_ease-in-out_infinite] overflow-visible">
                <g className="origin-[20px_20px] animate-[wingFlap_0.9s_ease-in-out_infinite]">
                  <path d="M20 20 C 12 8, 4 12, 6 22 C 10 20, 13 22, 15 25 Z" fill="#7a3fc4" />
                  <path d="M9 15 L13 23 M13 12 L15 23" stroke="#5a2a96" strokeWidth="1" strokeLinecap="round" />
                </g>
                <path d="M14 38 C 6 40, 4 34, 9 32" fill="none" stroke="#3aa564" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M5 33 l-3 -2 l3 -1.5 z" fill="#e04a3a" />
                <ellipse cx="22" cy="32" rx="10" ry="8.5" fill="#46c077" />
                <ellipse cx="22" cy="34.5" rx="6" ry="5" fill="#bdf2cf" />
                <path d="M19 30.5 h6 M18.5 33 h7 M19 35.5 h6" stroke="#8fdcaa" strokeWidth="0.9" strokeLinecap="round" />
                <circle cx="31" cy="20" r="9" fill="#46c077" />
                <path d="M26 12.5 l-1.5 -5 l4 3.5 z M33 11.5 l1 -5.5 l2.5 4.5 z" fill="#f5c84c" />
                <path d="M27 12.5 l2 -2 l1 2.5 M31 11.5 l2 -2 l1 2.5" fill="#3aa564" />
                <ellipse cx="38" cy="23" rx="5.5" ry="4.2" fill="#5ad08a" />
                <circle cx="39.5" cy="22" r="0.9" fill="#1c5c36" />
                <circle cx="37" cy="22" r="0.9" fill="#1c5c36" />
                <circle cx="31" cy="18" r="3.2" fill="#ffffff" />
                <circle cx="32" cy="18.3" r="1.9" fill="#141414" className="origin-[32px_18px] animate-[blink_4s_ease-in-out_infinite]" />
                <circle cx="32.6" cy="17.6" r="0.6" fill="#ffffff" />
                <path d="M35 25.5 q2 1.2 4 0" fill="none" stroke="#1c5c36" strokeWidth="0.9" strokeLinecap="round" />
                <g className="origin-[43px_23px] animate-[firePuff_1.8s_ease-out_infinite]">
                  <path d="M43 23 C 47 20, 50 22, 49 23 C 50 24, 47 26, 43 23 Z" fill="#ff9a3c" />
                  <path d="M44 23 C 46.5 21.8, 48 22.6, 47.5 23 C 48 23.4, 46.5 24.2, 44 23 Z" fill="#ffe27a" />
                </g>
                <rect x="16" y="38" width="3.5" height="4" rx="1.5" fill="#3aa564" />
                <rect x="24" y="38" width="3.5" height="4" rx="1.5" fill="#3aa564" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[16px] font-medium text-foreground">Deadline Dragon</h3>
              <p className="mt-0.5 text-[14px] leading-[20px] text-muted-foreground">A game to beat procrastination.</p>
            </div>
          </a>
        </li>
        <li>
          <a href="https://github.com/alexajunior" target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-[22px] bg-[linear-gradient(120deg,rgba(63,191,111,0.14),rgba(91,156,250,0.10)_50%,rgba(255,255,255,0))] p-4 transition-transform duration-300 active:scale-[0.98] lg:hover:-translate-y-0.5">
            <Avatar name="Kinfold" variant="blocks" shape="squircle" size={48} motion="always" interactive aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
            <div className="min-w-0 flex-1">
              <h3 className="text-[16px] font-medium text-foreground">Kinfold</h3>
              <p className="mt-0.5 text-[14px] leading-[20px] text-muted-foreground">Your personal finance officer.</p>
            </div>
          </a>
        </li>
        <li>
          <div className="group flex items-center gap-4 rounded-[22px] bg-[linear-gradient(120deg,rgba(176,214,90,0.18),rgba(255,226,120,0.10)_50%,rgba(255,255,255,0))] p-4">
            <Avatar name="Softpear" variant="bloom" shape="squircle" size={48} motion="always" interactive aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
            <div className="min-w-0 flex-1">
              <h3 className="text-[16px] font-medium text-foreground">Softpear</h3>
              <p className="mt-0.5 flex items-center gap-1.5 text-[14px] leading-[20px] text-muted-foreground">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Launching soon
              </p>
            </div>
          </div>
        </li>
      </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
