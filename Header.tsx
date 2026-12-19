import { useEffect, useRef, useState } from "react"
import { Menu, X } from "lucide-react"
import { Icon } from "@iconify/react"
import githubIcon from "@iconify-icons/logos/github-icon"
import linkedinIcon from "@iconify-icons/logos/linkedin-icon"
import xIcon from "@iconify-icons/logos/x"
import { motion, useScroll, useSpring } from "framer-motion"
import { GameIsland } from "./GameIsland"
import { ThemeToggle } from "./ThemeToggle"
import { useLocalTime } from "../lib/useLocalTime"

function LetterBlock({ letter, delay }: { letter: string; delay: number }) {
  return (
    <span className="block transition-transform duration-300 [perspective:240px] group-hover:-translate-y-1">
      <span className="relative block h-[18px] w-[18px] transform-3d" style={{ animation: `blockSway 5s ease-in-out ${delay}s infinite` }}>
        <span className="absolute inset-0 grid place-items-center rounded-[2px] bg-[#141414] text-[11px] leading-none font-black text-white" style={{ transform: "translateZ(9px)" }}>{letter}</span>
        <span className="absolute inset-0 rounded-[2px] bg-[#000000]" style={{ transform: "rotateY(90deg) translateZ(9px)" }} />
        <span className="absolute inset-0 rounded-[2px] bg-[#000000]" style={{ transform: "rotateY(-90deg) translateZ(9px)" }} />
        <span className="absolute inset-0 rounded-[2px] bg-[#4a4a4a]" style={{ transform: "rotateX(90deg) translateZ(9px)" }} />
        <span className="absolute inset-0 rounded-[2px] bg-[#2a2a2a]" style={{ transform: "rotateX(-90deg) translateZ(9px)" }} />
        <span className="absolute inset-0 rounded-[2px] bg-[#141414]" style={{ transform: "rotateY(180deg) translateZ(9px)" }} />
      </span>
    </span>
  )
}

export function Header() {
  const time = useLocalTime()
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 })

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const close = () => setOpen(false)
  const [active, setActive] = useState("work")
  const lock = useRef(0)

  const go = (id: string) => {
    setActive(id)
    lock.current = Date.now() + 1200
    window.setTimeout(close, 380)
  }

  useEffect(() => {
    const ids = ["work", "about", "events", "conferences", "writing", "contact"]
    const onScroll = () => {
      if (Date.now() < lock.current) return
      const y = window.innerHeight * 0.4
      let current = "work"
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= y) current = id
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "contact"
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md">
        <div className="relative mx-auto flex h-16 max-w-[640px] items-center justify-between px-6 lg:h-20 lg:max-w-none lg:px-12">
          <a href="#top" aria-label="Alex A. Junior, home" className="group flex items-center text-foreground transition-transform [perspective:400px] active:scale-95">
            <span aria-hidden="true" className="flex items-end gap-[5px] dark:invert dark:hue-rotate-180">
              <LetterBlock letter="A" delay={0} />
              <LetterBlock letter="L" delay={0.25} />
              <LetterBlock letter="X" delay={0.5} />
              <span className="mb-[1px] ml-0.5 block transition-transform duration-500 [perspective:240px] group-hover:-translate-y-1.5">
                <span className="relative block h-[7px] w-[7px] transform-3d" style={{ animation: "blockSway 5s ease-in-out 0.75s infinite" }}>
                  <span className="absolute inset-0 bg-[#3fbf6f]" style={{ transform: "translateZ(3.5px)" }} />
                  <span className="absolute inset-0 bg-[#2a9a56]" style={{ transform: "rotateY(90deg) translateZ(3.5px)" }} />
                  <span className="absolute inset-0 bg-[#2a9a56]" style={{ transform: "rotateY(-90deg) translateZ(3.5px)" }} />
                  <span className="absolute inset-0 bg-[#7ee2a2]" style={{ transform: "rotateX(90deg) translateZ(3.5px)" }} />
                  <span className="absolute inset-0 bg-[#1f7a43]" style={{ transform: "rotateY(180deg) translateZ(3.5px)" }} />
                </span>
              </span>
            </span>
          </a>
          <div className="absolute left-1/2 -translate-x-1/2">
            <GameIsland />
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-full bg-card text-foreground transition-transform active:scale-95 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
        <motion.div style={{ scaleX: progress }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent" />
      </header>

      <div
        data-open={open}
        className="pointer-events-none fixed inset-0 z-50 bg-foreground/20 opacity-0 transition-opacity duration-300 data-[open=true]:pointer-events-auto data-[open=true]:opacity-100"
        onClick={close}
      />
      <nav
        aria-label="Main"
        data-open={open}
        className="fixed inset-x-0 bottom-0 z-50 isolate mx-auto max-w-[640px] translate-y-full rounded-t-[28px] bg-background px-6 pt-3 pb-12 transition-transform duration-300 ease-out data-[open=true]:translate-y-0"
      >
        <div className="mx-auto mb-5 h-1 w-9 rounded-full bg-border" />
        <div className="flex items-center justify-between">
          <p className="text-[13px] text-muted-foreground">{time}</p>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="grid h-10 w-10 place-items-center rounded-full bg-card transition-transform active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <ul className="mt-4 space-y-1">
          <li>
            <a href="#work" onClick={() => go("work")} aria-current={active === "work" ? "true" : undefined} className="relative block rounded-[18px] px-4 py-3 text-[28px] leading-[1.2] tracking-[-0.02em] text-muted-foreground transition-colors duration-300 aria-[current=true]:text-background">
              {active === "work" && <motion.span layoutId="menu-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-[18px] bg-foreground" />}
              Software
            </a>
          </li>
          <li>
            <a href="#writing" onClick={() => go("writing")} aria-current={active === "writing" ? "true" : undefined} className="relative block rounded-[18px] px-4 py-3 text-[28px] leading-[1.2] tracking-[-0.02em] text-muted-foreground transition-colors duration-300 aria-[current=true]:text-background">
              {active === "writing" && <motion.span layoutId="menu-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-[18px] bg-foreground" />}
              Writing
            </a>
          </li>
          <li>
            <a href="#about" onClick={() => go("about")} aria-current={active === "about" ? "true" : undefined} className="relative block rounded-[18px] px-4 py-3 text-[28px] leading-[1.2] tracking-[-0.02em] text-muted-foreground transition-colors duration-300 aria-[current=true]:text-background">
              {active === "about" && <motion.span layoutId="menu-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-[18px] bg-foreground" />}
              About
            </a>
          </li>
          <li>
            <a href="#events" onClick={() => go("events")} aria-current={active === "events" ? "true" : undefined} className="relative block rounded-[18px] px-4 py-3 text-[28px] leading-[1.2] tracking-[-0.02em] text-muted-foreground transition-colors duration-300 aria-[current=true]:text-background">
              {active === "events" && <motion.span layoutId="menu-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-[18px] bg-foreground" />}
              Events
            </a>
          </li>
          <li>
            <a href="#conferences" onClick={() => go("conferences")} aria-current={active === "conferences" ? "true" : undefined} className="relative block rounded-[18px] px-4 py-3 text-[28px] leading-[1.2] tracking-[-0.02em] text-muted-foreground transition-colors duration-300 aria-[current=true]:text-background">
              {active === "conferences" && <motion.span layoutId="menu-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-[18px] bg-foreground" />}
              Conferences
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => go("contact")} aria-current={active === "contact" ? "true" : undefined} className="relative flex items-center gap-3 rounded-[18px] px-4 py-3 text-[28px] leading-[1.2] tracking-[-0.02em] text-muted-foreground transition-colors duration-300 aria-[current=true]:text-background">
              {active === "contact" && <motion.span layoutId="menu-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-[18px] bg-foreground" />}
              Contact <span className="h-2 w-2 rounded-full bg-accent" />
            </a>
          </li>
        </ul>
        <a href="mailto:alxdept@gmail.com" className="mt-6 block text-[15px] text-muted-foreground">Send an email</a>
        <div className="mt-4 flex gap-2">
          <a href="https://github.com/alexajunior" target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-11 w-11 place-items-center rounded-full bg-card text-foreground"><Icon icon={githubIcon} height={18} className="dark:brightness-0 dark:invert" /></a>
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="grid h-11 w-11 place-items-center rounded-full bg-card text-foreground"><Icon icon={xIcon} height={15} className="dark:brightness-0 dark:invert" /></a>
          <a href="https://linkedin.com/in/alexajuniorr" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full bg-card text-foreground"><Icon icon={linkedinIcon} height={17} className="dark:brightness-0 dark:invert" /></a>
        </div>
      </nav>
    </>
  )
}
