import { motion } from "framer-motion"
import { Icon } from "@iconify/react"
import githubIcon from "@iconify-icons/logos/github-icon"
import linkedinIcon from "@iconify-icons/logos/linkedin-icon"
import xIcon from "@iconify-icons/logos/x"
import { useActiveSection } from "../lib/useActiveSection"
import { useLocalTime } from "../lib/useLocalTime"

export function SideRail() {
  const [active, setActive] = useActiveSection()
  const time = useLocalTime()

  return (
    <aside className="fixed top-0 left-0 z-30 hidden h-screen w-[260px] flex-col justify-between px-12 pt-36 pb-10 lg:flex">
      <nav aria-label="Sections">
        <ul className="isolate space-y-1">
          <li>
            <a href="#work" onClick={() => setActive("work")} aria-current={active === "work" ? "true" : undefined} className="relative block w-fit rounded-full px-3 py-1.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-background">
              {active === "work" && <motion.span layoutId="rail-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-foreground" />}
              Software
            </a>
          </li>
          <li>
            <a href="#about" onClick={() => setActive("about")} aria-current={active === "about" ? "true" : undefined} className="relative block w-fit rounded-full px-3 py-1.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-background">
              {active === "about" && <motion.span layoutId="rail-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-foreground" />}
              About
            </a>
          </li>
          <li>
            <a href="#events" onClick={() => setActive("events")} aria-current={active === "events" ? "true" : undefined} className="relative block w-fit rounded-full px-3 py-1.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-background">
              {active === "events" && <motion.span layoutId="rail-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-foreground" />}
              Events
            </a>
          </li>
          <li>
            <a href="#conferences" onClick={() => setActive("conferences")} aria-current={active === "conferences" ? "true" : undefined} className="relative block w-fit rounded-full px-3 py-1.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-background">
              {active === "conferences" && <motion.span layoutId="rail-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-foreground" />}
              Conferences
            </a>
          </li>
          <li>
            <a href="#writing" onClick={() => setActive("writing")} aria-current={active === "writing" ? "true" : undefined} className="relative block w-fit rounded-full px-3 py-1.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-background">
              {active === "writing" && <motion.span layoutId="rail-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-foreground" />}
              Writing
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setActive("contact")} aria-current={active === "contact" ? "true" : undefined} className="relative flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground aria-[current=true]:text-background">
              {active === "contact" && <motion.span layoutId="rail-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-foreground" />}
              Contact <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </a>
          </li>
        </ul>
      </nav>

      <div className="space-y-4">
        <a href="mailto:alxdept@gmail.com" className="block text-[13px] text-muted-foreground transition-colors hover:text-foreground">Send an email</a>
        <div className="flex gap-2">
          <a href="https://github.com/alexajunior" target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-full bg-card transition-transform hover:-translate-y-0.5"><Icon icon={githubIcon} height={16} className="dark:brightness-0 dark:invert" /></a>
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="grid h-9 w-9 place-items-center rounded-full bg-card transition-transform hover:-translate-y-0.5"><Icon icon={xIcon} height={13} className="dark:brightness-0 dark:invert" /></a>
          <a href="https://linkedin.com/in/alexajuniorr" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full bg-card transition-transform hover:-translate-y-0.5"><Icon icon={linkedinIcon} height={15} className="dark:brightness-0 dark:invert" /></a>
        </div>
        <p className="text-[12px] text-subtle">{time}</p>
      </div>
    </aside>
  )
}
