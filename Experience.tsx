import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Plus } from "lucide-react"

const expand = {
  initial: { height: 0, opacity: 0 },
  animate: { height: "auto", opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
}

export function Experience() {
  const [open, setOpen] = useState<string | null>(null)
  const [all, setAll] = useState(false)
  const toggle = (id: string) => setOpen((o) => (o === id ? null : id))

  return (
    <section id="experience" aria-labelledby="exp-title" className="px-6 pb-16 lg:px-0">
      <button type="button" onClick={() => setAll((v) => !v)} aria-expanded={all} aria-controls="exp-list" className="group flex w-full items-center justify-between gap-3 rounded-[18px] bg-card px-4 py-4 text-left">
        <h2 id="exp-title" className="text-[15px] font-medium text-foreground">Selected contributions</h2>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#5b7cfa] text-white ring-4 ring-[#5b7cfa]/20 transition-transform duration-300 group-aria-expanded:scale-110">
          <Plus className="h-4 w-4 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {all && (
      <motion.div id="exp-list" {...expand} className="overflow-hidden">
      <ol className="mt-4 divide-y divide-border border-y border-border">
        <li>
          <button type="button" onClick={() => toggle("lvlup")} aria-expanded={open === "lvlup"} aria-controls="exp-lvlup" className="group flex w-full items-center gap-3 py-4 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-300 group-aria-expanded:bg-foreground group-aria-expanded:text-background">
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
            <h3 className="flex-1 text-[15px] font-normal text-foreground">Venture Capital Scout, LvlUp Ventures</h3>
            <span className="shrink-0 text-[13px] text-subtle">Dec 2026 — Now</span>
          </button>
          <AnimatePresence initial={false}>
            {open === "lvlup" && (
              <motion.div id="exp-lvlup" {...expand} className="overflow-hidden">
                <p className="pb-4 pl-10 text-[15px] leading-[24px] text-muted-foreground">Finding early and growing startups and connecting them with LvlUp Ventures for investment and support.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        <li>
          <button type="button" onClick={() => toggle("clay")} aria-expanded={open === "clay"} aria-controls="exp-clay" className="group flex w-full items-center gap-3 py-4 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-300 group-aria-expanded:bg-foreground group-aria-expanded:text-background">
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
            <h3 className="flex-1 text-[15px] font-normal text-foreground">Clay Campus Ambassador</h3>
            <span className="shrink-0 text-[13px] text-subtle">Dec 2026 — Now</span>
          </button>
          <AnimatePresence initial={false}>
            {open === "clay" && (
              <motion.div id="exp-clay" {...expand} className="overflow-hidden">
                <p className="pb-4 pl-10 text-[15px] leading-[24px] text-muted-foreground">Representing Clay on campus — introducing students to data-driven growth tools and building a community of early adopters.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        <li>
          <button type="button" onClick={() => toggle("notion")} aria-expanded={open === "notion"} aria-controls="exp-notion" className="group flex w-full items-center gap-3 py-4 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-300 group-aria-expanded:bg-foreground group-aria-expanded:text-background">
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
            <h3 className="flex-1 text-[15px] font-normal text-foreground">Notion Official Leader</h3>
            <span className="shrink-0 text-[13px] text-subtle">Aug 2026 — Now</span>
          </button>
          <AnimatePresence initial={false}>
            {open === "notion" && (
              <motion.div id="exp-notion" {...expand} className="overflow-hidden">
                <p className="pb-4 pl-10 text-[15px] leading-[24px] text-muted-foreground">Helping young people centralize all their tasks, notes and plans in one place.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        <li>
          <button type="button" onClick={() => toggle("braveon")} aria-expanded={open === "braveon"} aria-controls="exp-braveon" className="group flex w-full items-center gap-3 py-4 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-300 group-aria-expanded:bg-foreground group-aria-expanded:text-background">
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
            <h3 className="flex-1 text-[15px] font-normal text-foreground">Braveon AI</h3>
            <span className="shrink-0 text-[13px] text-subtle">Jan 2026 — Now</span>
          </button>
          <AnimatePresence initial={false}>
            {open === "braveon" && (
              <motion.div id="exp-braveon" {...expand} className="overflow-hidden">
                <p className="pb-4 pl-10 text-[15px] leading-[24px] text-muted-foreground">A startup studio building AI-native tools for companies.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        <li>
          <button type="button" onClick={() => toggle("solve")} aria-expanded={open === "solve"} aria-controls="exp-solve" className="group flex w-full items-center gap-3 py-4 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-300 group-aria-expanded:bg-foreground group-aria-expanded:text-background">
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
            <h3 className="flex-1 text-[15px] font-normal text-foreground">Judge, MIT Solve 2027 Global Challenges</h3>
            <span className="shrink-0 text-[13px] text-subtle">Nov — Dec 2026</span>
          </button>
          <AnimatePresence initial={false}>
            {open === "solve" && (
              <motion.div id="exp-solve" {...expand} className="overflow-hidden">
                <p className="pb-4 pl-10 text-[15px] leading-[24px] text-muted-foreground">Reviewed and evaluated applications from innovators worldwide.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        <li>
          <button type="button" onClick={() => toggle("boston")} aria-expanded={open === "boston"} aria-controls="exp-boston" className="group flex w-full items-center gap-3 py-4 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-300 group-aria-expanded:bg-foreground group-aria-expanded:text-background">
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
            <h3 className="flex-1 text-[15px] font-normal text-foreground">Venture Scout, Boston Square Ventures</h3>
            <span className="shrink-0 text-[13px] text-subtle">Nov — Dec 2026</span>
          </button>
          <AnimatePresence initial={false}>
            {open === "boston" && (
              <motion.div id="exp-boston" {...expand} className="overflow-hidden">
                <p className="pb-4 pl-10 text-[15px] leading-[24px] text-muted-foreground">Scouted promising early-stage startups and introduced their founders to Boston Square Ventures.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        <li>
          <button type="button" onClick={() => toggle("hacktoberfest")} aria-expanded={open === "hacktoberfest"} aria-controls="exp-hacktoberfest" className="group flex w-full items-center gap-3 py-4 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-300 group-aria-expanded:bg-foreground group-aria-expanded:text-background">
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
            <span className="flex flex-1 flex-col">
              <h3 className="text-[15px] font-normal text-foreground">Lead Organizer, Hacktoberfest Hack Day × Braveon AI</h3>
              <span className="mt-0.5 text-[13px] text-subtle">Major League Hacking</span>
            </span>
            <span className="shrink-0 text-[13px] text-subtle">Oct 2026</span>
          </button>
          <AnimatePresence initial={false}>
            {open === "hacktoberfest" && (
              <motion.div id="exp-hacktoberfest" {...expand} className="overflow-hidden">
                <p className="pb-4 pl-10 text-[15px] leading-[24px] text-muted-foreground">As host, helped young builders make their first contribution to open source.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        <li>
          <button type="button" onClick={() => toggle("tableau")} aria-expanded={open === "tableau"} aria-controls="exp-tableau" className="group flex w-full items-center gap-3 py-4 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-300 group-aria-expanded:bg-foreground group-aria-expanded:text-background">
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
            <h3 className="flex-1 text-[15px] font-normal text-foreground">Tableau Ambassador 2025</h3>
            <span className="shrink-0 text-[13px] text-subtle">Sep 2025 — Aug 2026</span>
          </button>
          <AnimatePresence initial={false}>
            {open === "tableau" && (
              <motion.div id="exp-tableau" {...expand} className="overflow-hidden">
                <p className="pb-4 pl-10 text-[15px] leading-[24px] text-muted-foreground">Mentored my community on data literacy as one of only 386 Tableau Ambassadors worldwide.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        <li>
          <button type="button" onClick={() => toggle("spaceapps")} aria-expanded={open === "spaceapps"} aria-controls="exp-spaceapps" className="group flex w-full items-center gap-3 py-4 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-300 group-aria-expanded:bg-foreground group-aria-expanded:text-background">
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
            <h3 className="flex-1 text-[15px] font-normal text-foreground">NASA International Space Apps Challenge</h3>
            <span className="shrink-0 text-[13px] text-subtle">Oct 2025</span>
          </button>
          <AnimatePresence initial={false}>
            {open === "spaceapps" && (
              <motion.div id="exp-spaceapps" {...expand} className="overflow-hidden">
                <p className="pb-4 pl-10 text-[15px] leading-[24px] text-muted-foreground">Formed a team to research and build a solution to NASA’s climate challenges.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        <li>
          <button type="button" onClick={() => toggle("mckinsey")} aria-expanded={open === "mckinsey"} aria-controls="exp-mckinsey" className="group flex w-full items-center gap-3 py-4 text-left">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-card text-foreground transition-colors duration-300 group-aria-expanded:bg-foreground group-aria-expanded:text-background">
              <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
            <h3 className="flex-1 text-[15px] font-normal text-foreground">McKinsey Forward Program</h3>
            <span className="shrink-0 text-[13px] text-subtle">Apr — Jul 2025</span>
          </button>
          <AnimatePresence initial={false}>
            {open === "mckinsey" && (
              <motion.div id="exp-mckinsey" {...expand} className="overflow-hidden">
                <p className="pb-4 pl-10 text-[15px] leading-[24px] text-muted-foreground">Completed a 10-week program on core business, leadership and digital skills.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </li>
      </ol>
      </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
