import { useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, ArrowLeft, ArrowRight, Leaf, Wind, Stethoscope, Plus } from "lucide-react"
import { assetPath } from "../lib/assetPath"

const rail = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const card = {
  hidden: { opacity: 0, x: 60, scale: 0.96 },
  visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } },
}

export function Work() {
  const railRef = useRef<HTMLDivElement>(null)
  const nudge = (dir: number) => railRef.current?.scrollBy({ left: dir * 470, behavior: "smooth" })

  const [open, setOpen] = useState(false)

  return (
    <section id="work" aria-labelledby="work-title" className="pb-16">
      <div className="px-6 lg:max-w-[520px] lg:px-0">
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="work-projects" className="group relative block h-[156px] w-full text-left [perspective:900px]">
          <span className="absolute top-0 left-0 h-7 w-[40%] rounded-t-[14px] bg-[#e2ad3b]" />
          <span className="absolute inset-x-0 top-6 bottom-0 rounded-[20px] rounded-tl-none bg-[#e2ad3b] shadow-[0_18px_34px_-16px_rgba(90,68,16,0.55)]" />
          <span className="absolute inset-x-[7%] top-[18px] h-[70%] -rotate-3 rounded-[10px] bg-[#f2f8f5] px-3 pt-1.5 text-[11px] font-medium text-[#11191d] shadow-sm transition-transform duration-500 group-hover:-translate-y-1.5 group-aria-expanded:-translate-y-5">CarbonSight</span>
          <span className="absolute inset-x-[10%] top-[24px] h-[70%] rotate-2 rounded-[10px] bg-[#ffffff] px-3 pt-1.5 text-right text-[11px] font-medium text-[#141414] shadow-sm transition-transform delay-75 duration-500 group-hover:-translate-y-1 group-aria-expanded:-translate-y-4">Inhala</span>
          <span className="absolute inset-x-[13%] top-[30px] h-[70%] -rotate-1 rounded-[10px] bg-[#fde7ee] px-3 pt-1.5 text-center text-[11px] font-medium text-[#6b1f36] shadow-sm transition-transform delay-150 duration-500 group-hover:-translate-y-0.5 group-aria-expanded:-translate-y-3">NurseFlow</span>
          <span className="absolute inset-x-0 top-[52px] bottom-0 flex origin-bottom items-end justify-between rounded-[20px] bg-[#f5c84c] px-5 pb-4 shadow-[0_-6px_14px_-8px_rgba(90,68,16,0.4)] transition-transform duration-500 ease-out group-aria-expanded:-rotate-x-[28deg]">
            <span className="flex flex-col">
              <h2 id="work-title" className="text-[19px] font-semibold tracking-[-0.01em] text-[#3d2e08]">Software Projects</h2>
              <span className="text-[13px] text-[#6b5413]">3 projects</span>
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#3d2e08] text-[#f5c84c] transition-colors duration-300 group-aria-expanded:bg-[#ffffff] group-aria-expanded:text-[#3d2e08]">
              <Plus className="h-4 w-4 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
            </span>
          </span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="work-projects"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
            className="overflow-hidden"
          >
      <div className="mt-5 mb-4 hidden items-center justify-end lg:flex">
        <div className="flex gap-2">
          <button type="button" onClick={() => nudge(-1)} aria-label="Previous project" className="grid h-9 w-9 place-items-center rounded-full bg-card text-foreground transition-colors hover:bg-foreground hover:text-background"><ArrowLeft className="h-4 w-4" /></button>
          <button type="button" onClick={() => nudge(1)} aria-label="Next project" className="grid h-9 w-9 place-items-center rounded-full bg-card text-foreground transition-colors hover:bg-foreground hover:text-background"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
      <motion.div ref={railRef} variants={rail} initial="hidden" animate="visible" className="mt-5 flex snap-x lg:mt-0 snap-mandatory gap-3 overflow-x-auto scroll-px-6 px-6 pb-2 [scrollbar-width:none] lg:w-[calc(100vw-260px)] lg:gap-5 lg:scroll-px-0 lg:px-0 lg:pr-12 xl:w-[calc(100vw-300px)] [&::-webkit-scrollbar]:hidden">
        <motion.article variants={card} className="w-[86%] max-w-[456px] shrink-0 snap-start lg:w-[456px]">
          <a href="https://carbonsight.xyz" target="_blank" rel="noreferrer" className="group relative flex aspect-[456/365] flex-col justify-center rounded-[28px] bg-[#f2f8f5] px-[8%] transition-transform duration-300 active:scale-[0.98] dark:bg-[#12241b]">
            <p className="absolute top-4 left-5 text-[12px] font-medium text-[#11191d] dark:text-foreground">See. Scan. Get Healthy.</p>
            <span className="absolute top-3.5 right-4 grid h-8 w-8 place-items-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
            <div className="aspect-[378/213] overflow-hidden rounded-[8px] bg-[#cfe6da]">
              <img src={assetPath("mercury-stock/adobe-stock-506773147-3c84b9d761b2.jpg")} alt="Phone app tracking healthy food" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] group-active:scale-[1.04]" onError={(e) => { e.currentTarget.hidden = true }} />
            </div>
          </a>
          <div className="mt-3 flex items-center gap-2 text-[15px]">
            <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-[#1bb170] text-white"><Leaf className="h-3 w-3" /></span>
            <h3 className="font-normal text-foreground">CarbonSight</h3>
            <span className="text-subtle">/</span>
            <p className="text-muted-foreground">Carbon footprint tracker</p>
          </div>
          <p className="mt-1.5 text-[14px] leading-[21px] text-muted-foreground">Log meals, scan food and gadgets with on-device AI, and stay under a daily CO₂e budget.</p>
        </motion.article>

        <motion.article variants={card} className="w-[86%] max-w-[456px] shrink-0 snap-start lg:w-[456px]">
          <a href="https://inhala.onbraveon.tech" target="_blank" rel="noreferrer" className="group relative flex aspect-[456/365] flex-col justify-center rounded-[28px] bg-card px-[8%] transition-transform duration-300 active:scale-[0.98]">
            <p className="absolute top-4 left-5 text-[12px] font-medium text-foreground">Breathe healthy and safer.</p>
            <span className="absolute top-3.5 right-4 grid h-8 w-8 place-items-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
            <div className="aspect-[378/213] overflow-hidden rounded-[8px] bg-[#cccccc]">
              <img src={assetPath("mercury-stock/adobe-stock-554316532-5cd7163a8555.jpg")} alt="Woman taking a calm deep breath outdoors" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] group-active:scale-[1.04]" onError={(e) => { e.currentTarget.hidden = true }} />
            </div>
          </a>
          <div className="mt-3 flex items-center gap-2 text-[15px]">
            <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-[#5b9cfa] text-white"><Wind className="h-3 w-3" /></span>
            <h3 className="font-normal text-foreground">Inhala</h3>
            <span className="text-subtle">/</span>
            <p className="text-muted-foreground">Breathing &amp; wellness</p>
          </div>
          <p className="mt-1.5 text-[14px] leading-[21px] text-muted-foreground">An AI-powered companion for healthier, safer breathing and respiratory wellbeing.</p>
        </motion.article>

        <motion.article variants={card} className="w-[86%] max-w-[456px] shrink-0 snap-start lg:w-[456px]">
          <a href="https://nurseflow.onbraveon.tech" target="_blank" rel="noreferrer" className="group relative flex aspect-[456/365] flex-col justify-center rounded-[28px] bg-card px-[8%] transition-transform duration-300 active:scale-[0.98]">
            <p className="absolute top-4 left-5 text-[12px] font-medium text-foreground">Less charting. More caring.</p>
            <span className="absolute top-3.5 right-4 grid h-8 w-8 place-items-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
            <div className="aspect-[378/213] overflow-hidden rounded-[8px] bg-[#cccccc]">
              <img src={assetPath("mercury-stock/adobe-stock-275762775-cd6d4d9eaeb2.jpg")} alt="Nurse using a digital tablet" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] group-active:scale-[1.04]" onError={(e) => { e.currentTarget.hidden = true }} />
            </div>
          </a>
          <div className="mt-3 flex items-center gap-2 text-[15px]">
            <span className="grid h-5 w-5 place-items-center rounded-[5px] bg-[#e5547a] text-white"><Stethoscope className="h-3 w-3" /></span>
            <h3 className="font-normal text-foreground">NurseFlow</h3>
            <span className="text-subtle">/</span>
            <p className="text-muted-foreground">Healthcare workflow</p>
          </div>
          <p className="mt-1.5 text-[14px] leading-[21px] text-muted-foreground">Streamlines nursing workflows so care teams spend less time on admin and more with patients.</p>
        </motion.article>
      </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
