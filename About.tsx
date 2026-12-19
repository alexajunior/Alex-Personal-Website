import { useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Folder, Lightbulb, Plus, CalendarCheck, Mic, Ear } from "lucide-react"
import Avatar from "@winkfold/avatars"
import { assetPath } from "../lib/assetPath"
import { Reveal } from "./Reveal"
import { DeskAdder } from "./DeskAdder"

export function About() {
  const board = useRef<HTMLDivElement>(null)
  const [bio, setBio] = useState(false)

  return (
    <section id="about" aria-labelledby="about-title" className="px-6 pb-16 lg:px-0">
      <div className="mb-10 h-px bg-border" />
      <Reveal>
        <h2 id="about-title" className="text-[15px] font-medium text-foreground">A little about me</h2>
        <p className="mt-1 text-[13px] text-subtle">Drag things around, or tap + to add your own.</p>
      </Reveal>

      <div ref={board} className="relative mt-6 h-[470px] touch-pan-y">
        <motion.figure
          drag
          dragConstraints={board}
          dragElastic={0.15}
          whileDrag={{ scale: 1.04, zIndex: 40 }}
          initial={{ opacity: 0, y: 30, rotate: -10 }}
          whileInView={{ opacity: 1, y: 0, rotate: -4 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="absolute top-6 left-[2%] z-10 w-[38%] cursor-grab rounded-[18px] bg-background p-1.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.28)] active:cursor-grabbing"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-[12px] bg-[#cccccc]">
            <img src={assetPath("mercury-attachments/alex-portrait.jpg")} alt="Portrait of Alex A. Junior" draggable={false} className="h-full w-full object-cover object-[50%_30%]" onError={(e) => { e.currentTarget.hidden = true }} />
          </div>
          <figcaption className="absolute -bottom-3 left-4 rounded-full bg-foreground px-3 py-1 text-[12px] font-medium text-background">That’s me</figcaption>
        </motion.figure>

        <motion.figure
          drag
          dragConstraints={board}
          dragElastic={0.15}
          whileDrag={{ scale: 1.05, zIndex: 40 }}
          initial={{ opacity: 0, y: 30, rotate: 14 }}
          whileInView={{ opacity: 1, y: 0, rotate: 6 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.16, 1, 0.3, 1] as const }}
          className="absolute top-0 right-[2%] z-0 w-[38%] cursor-grab bg-background p-1.5 pb-7 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.25)] active:cursor-grabbing"
        >
          <div className="aspect-square overflow-hidden bg-[#1a1a1a]">
            <img src={assetPath("mercury-stock/adobe-stock-156494942-1c44f7501eec.jpg")} alt="Colourful folded paper origami cranes" draggable={false} className="h-full w-full object-cover" onError={(e) => { e.currentTarget.hidden = true }} />
          </div>
          <figcaption className="absolute bottom-1.5 left-0 w-full text-center font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground">weekends</figcaption>
        </motion.figure>

        <motion.figure
          drag
          dragConstraints={board}
          dragElastic={0.15}
          whileDrag={{ scale: 1.05, zIndex: 40 }}
          initial={{ opacity: 0, y: 30, rotate: -6 }}
          whileInView={{ opacity: 1, y: 0, rotate: 4 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] as const }}
          className="absolute top-[200px] right-[4%] z-0 w-[40%] cursor-grab bg-background p-1.5 pb-7 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.25)] active:cursor-grabbing"
        >
          <div className="aspect-[4/3] overflow-hidden bg-[#eeeeee]">
            <img src={assetPath("mercury-attachments/community-meetup.jpg")} alt="Community meetup with builders gathered in a cafe" draggable={false} className="h-full w-full object-cover object-[50%_42%]" onError={(e) => { e.currentTarget.hidden = true }} />
          </div>
          <figcaption className="absolute bottom-1.5 left-0 w-full text-center font-[family-name:var(--font-mono)] text-[11px] text-muted-foreground">where it happens</figcaption>
        </motion.figure>

        <motion.div
          drag
          dragConstraints={board}
          dragElastic={0.15}
          whileDrag={{ scale: 1.08, zIndex: 40 }}
          initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.35 }}
          className="absolute top-[360px] left-[46%] z-20 cursor-grab active:cursor-grabbing"
        >
          <a href="#events" draggable={false} className="block">
            <div className="relative h-[78px] w-[104px]">
              <span className="absolute top-0 left-0 h-4 w-11 rounded-t-[8px] bg-[#e9b949]" />
              <span className="absolute top-3 left-0 h-[66px] w-full rounded-[10px] rounded-tl-none bg-[#f5c84c] shadow-[0_10px_20px_-8px_rgba(0,0,0,0.3)]" />
              <span className="absolute top-[30px] left-3 flex items-center gap-1 text-[12px] font-semibold text-[#5a4410]">
                <Folder className="h-3.5 w-3.5" /> Events
              </span>
            </div>
          </a>
        </motion.div>

        <motion.div
          drag
          dragConstraints={board}
          dragElastic={0.15}
          whileDrag={{ scale: 1.06, zIndex: 40 }}
          initial={{ opacity: 0, scale: 0.7, rotate: 8 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -3 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.45 }}
          className="absolute top-[340px] left-[2%] z-20 w-[40%] cursor-grab rounded-[4px] bg-[#fff3a8] p-3 shadow-[0_12px_24px_-10px_rgba(0,0,0,0.3)] active:cursor-grabbing"
        >
          <p className="flex items-center gap-1 text-[12px] font-semibold text-[#6b5a00]"><Lightbulb className="h-3.5 w-3.5" /> How I think</p>
          <p className="mt-1 text-[13px] leading-[18px] text-[#3d3400]">Start small, make it personal, then let it grow.</p>
        </motion.div>

        <DeskAdder board={board} />
      </div>

      <Reveal className="mt-4">
        <button type="button" onClick={() => setBio((v) => !v)} aria-expanded={bio} aria-controls="about-bio" className="group flex w-full items-center justify-between gap-3 rounded-[18px] bg-card px-4 py-4 text-left">
          <h3 className="text-[15px] font-medium text-foreground">More about me</h3>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f5c84c] text-[#5a4410] shadow-[0_6px_14px_-6px_rgba(245,200,76,0.9)] transition-transform duration-300 group-aria-expanded:scale-110">
            <Plus className="h-4 w-4 transition-transform duration-300 group-aria-expanded:rotate-45" strokeWidth={2.5} />
          </span>
        </button>
        <AnimatePresence initial={false}>
          {bio && (
            <motion.div
              id="about-bio"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
              className="overflow-hidden"
            >
              <div className="px-1 pt-4">
        <p className="text-[15px] leading-[24px] text-foreground">
          I’m Alex — I build technology that works where internet access is limited.
        </p>
        <p className="mt-4 text-[15px] leading-[24px] text-muted-foreground">
          Most of my work is offline-first: tools that help underserved communities access climate data and education without reliable connectivity.
        </p>
        <p className="mt-4 text-[15px] leading-[24px] text-muted-foreground">
          As founder of Braveon AI, my multi-venture startup studio, I mentor 200+ people on technology and entrepreneurship, and work across a global network of Leadership and Vocational Orientation centres with one throughline: making sure builders from underserved communities aren’t left out of emerging technology.
        </p>
        <p className="mt-4 text-[15px] leading-[24px] text-muted-foreground">
          When I founded CarbonSight, I shipped a carbon footprint tracker now used by 1,000+ people in low-resource environments. That work took me to AWS re:Invent 2025 and the World Bank Summit 2026 (online) — proof that constraints can drive better engineering.
        </p>
        <p className="mt-4 text-[15px] leading-[24px] text-muted-foreground">
          I’ve been a Google Cloud Innovator and a Tableau Ambassador, and I’m a Silver Award winner in the Queen’s Commonwealth Essay Competition.
        </p>
        <p className="mt-4 text-[15px] leading-[24px] text-muted-foreground">
          When I’m not building, you’ll find me with a sheet of paper, making art.
        </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Reveal>

      <Reveal className="mt-10">
        <h3 className="text-[15px] font-medium text-foreground">How I think</h3>
      </Reveal>
      <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <li>
          <Reveal delay={0.05} className="h-full rounded-[20px] bg-card p-4">
            <span className="flex h-10 items-center" aria-hidden="true">
              <span className="rounded-full ring-2 ring-card"><Avatar avatar="profiles/charcoal-fade" name="Member 1" shape="circle" size={34} motion="always" /></span>
              <span className="-ml-3 rounded-full ring-2 ring-card"><Avatar avatar="profiles/flower-bob" name="Member 2" shape="circle" size={34} motion="always" /></span>
              <span className="-ml-3 rounded-full ring-2 ring-card"><Avatar avatar="profiles/round-frames" name="Member 3" shape="circle" size={34} motion="always" /></span>
            </span>
            <h4 className="mt-3 text-[15px] font-medium text-foreground">People first</h4>
            <p className="mt-1 text-[13px] leading-[19px] text-muted-foreground">Members aren’t numbers. Know names, stories and goals.</p>
          </Reveal>
        </li>
        <li>
          <Reveal delay={0.12} className="h-full rounded-[20px] bg-card p-4">
            <span className="relative block h-10 w-10" aria-hidden="true">
              <Avatar avatar="profiles/combed-side-part" name="Show up consistently" shape="circle" size={40} motion="always" />
              <span className="absolute -right-1.5 -bottom-1 grid h-5 w-5 place-items-center rounded-full bg-accent text-accent-foreground ring-2 ring-card"><CalendarCheck className="h-3 w-3" /></span>
            </span>
            <h4 className="mt-3 text-[15px] font-medium text-foreground">Show up consistently</h4>
            <p className="mt-1 text-[13px] leading-[19px] text-muted-foreground">Communication builds trust. Keep members in the loop, always.</p>
          </Reveal>
        </li>
        <li>
          <Reveal delay={0.19} className="h-full rounded-[20px] bg-card p-4">
            <span className="relative block h-10 w-10" aria-hidden="true">
              <Avatar avatar="profiles/first-curl" name="Give members the mic" shape="circle" size={40} motion="always" />
              <span className="absolute -right-1.5 -bottom-1 grid h-5 w-5 place-items-center rounded-full bg-[#f5c84c] text-[#5a4410] ring-2 ring-card"><Mic className="h-3 w-3" /></span>
            </span>
            <h4 className="mt-3 text-[15px] font-medium text-foreground">Give members the mic</h4>
            <p className="mt-1 text-[13px] leading-[19px] text-muted-foreground">The best communities are led by their members, not run at them.</p>
          </Reveal>
        </li>
        <li>
          <Reveal delay={0.26} className="h-full rounded-[20px] bg-card p-4">
            <span className="relative block h-10 w-10" aria-hidden="true">
              <Avatar avatar="pixels/headphones" name="Listen, then act" shape="circle" size={40} motion="always" />
              <span className="absolute -right-1.5 -bottom-1 grid h-5 w-5 place-items-center rounded-full bg-[#5b7cfa] text-white ring-2 ring-card"><Ear className="h-3 w-3" /></span>
            </span>
            <h4 className="mt-3 text-[15px] font-medium text-foreground">Listen, then act</h4>
            <p className="mt-1 text-[13px] leading-[19px] text-muted-foreground">Feedback loops turn member ideas into real product wins.</p>
          </Reveal>
        </li>
      </ul>
    </section>
  )
}
