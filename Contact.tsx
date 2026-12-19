import { useEffect, useState } from "react"
import { Copy, Check, Mail } from "lucide-react"
import { Icon } from "@iconify/react"
import githubIcon from "@iconify-icons/logos/github-icon"
import linkedinIcon from "@iconify-icons/logos/linkedin-icon"
import xIcon from "@iconify-icons/logos/x"
import { useLocalTime } from "../lib/useLocalTime"
import { BookCall } from "./BookCall"
import { showToast } from "./Toast"
import Avatar from "@winkfold/avatars"

const EMAIL = "alxdept@gmail.com"

export function Contact() {
  const time = useLocalTime()
  const [copied, setCopied] = useState(false)
  const [booking, setBooking] = useState(false)
  const [flash, setFlash] = useState(false)

  useEffect(() => {
    let t = 0
    const on = () => {
      setFlash(true)
      window.clearTimeout(t)
      t = window.setTimeout(() => setFlash(false), 2400)
    }
    window.addEventListener("highlight-copy", on)
    const openBook = () => setBooking(true)
    window.addEventListener("open-book-call", openBook)
    return () => {
      window.removeEventListener("highlight-copy", on)
      window.removeEventListener("open-book-call", openBook)
      window.clearTimeout(t)
    }
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
    } catch {
      /* clipboard unavailable */
    }
    setCopied(true)
    showToast("Email copied to clipboard")
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-6 pb-10 lg:px-0 lg:pb-16">
      <div className="mb-12 h-px bg-border" />
      <div className="mb-5 flex items-center" aria-hidden="true">
        <span className="animate-[wiggle_3s_ease-in-out_infinite]"><Avatar avatar="doodles/beaming" name="Hi 1" colors={["#E5484D"]} shape="circle" size={44} motion="always" interactive /></span>
        <span className="-ml-3 animate-[wiggle_3s_ease-in-out_0.4s_infinite] rounded-full ring-4 ring-background"><Avatar name="Alex A. Junior" variant="blocks" colors={["#3fbf6f"]} shape="circle" size={44} motion="always" interactive /></span>
        <span className="-ml-3 animate-[wiggle_3s_ease-in-out_0.8s_infinite] rounded-full ring-4 ring-background"><Avatar avatar="doodles/winking" name="Hi 3" colors={["#F5B700"]} shape="circle" size={44} motion="always" interactive /></span>
        <span className="-ml-3 animate-[wiggle_3s_ease-in-out_1.2s_infinite] rounded-full ring-4 ring-background"><Avatar avatar="doodles/heart-eyes" name="Hi 4" colors={["#108DFB"]} shape="circle" size={44} motion="always" interactive /></span>
      </div>
      <h2 id="contact-title" className="text-[34px] leading-[39px] font-normal tracking-[-0.02em] text-foreground">
        Got something in mind? <span className="text-subtle">Reach out — let’s make it real.</span>
      </h2>
      <div className="mt-8 flex gap-2">
        <button type="button" onClick={() => setBooking(true)} className="flex h-12 flex-1 items-center justify-center rounded-full bg-foreground text-[15px] font-medium text-background transition-transform active:scale-[0.98]">
          Get in touch
        </button>
        <button
          id="copy-email"
          type="button"
          onClick={copy}
          data-flash={flash}
          aria-label="Copy email address"
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-card px-5 text-[15px] font-medium text-foreground ring-0 ring-accent transition-all duration-300 active:scale-[0.98] data-[flash=true]:scale-105 data-[flash=true]:animate-pulse data-[flash=true]:bg-accent data-[flash=true]:text-accent-foreground data-[flash=true]:ring-4 data-[flash=true]:ring-accent/30"
        >
          {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>

      <footer className="mt-16 text-[13px] text-muted-foreground">
        <div className="flex gap-3">
          <a href="https://github.com/alexajunior" target="_blank" rel="noreferrer" aria-label="GitHub" className="grid h-12 w-12 place-items-center rounded-full bg-card transition-transform duration-300 hover:-translate-y-1 active:scale-90">
            <Icon icon={githubIcon} height={22} className="transition-[filter] duration-700 dark:brightness-0 dark:invert" />
          </a>
          <a href="https://linkedin.com/in/alexajuniorr" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-12 w-12 place-items-center rounded-full bg-card transition-transform duration-300 hover:-translate-y-1 active:scale-90">
            <Icon icon={linkedinIcon} height={20} className="transition-[filter] duration-700 dark:brightness-0 dark:invert" />
          </a>
          <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="grid h-12 w-12 place-items-center rounded-full bg-card transition-transform duration-300 hover:-translate-y-1 active:scale-90">
            <Icon icon={xIcon} height={18} className="transition-[filter] duration-700 dark:brightness-0 dark:invert" />
          </a>
          <a href={`mailto:${EMAIL}`} aria-label="Email" className="grid h-12 w-12 place-items-center rounded-full bg-card text-foreground transition-transform duration-300 hover:-translate-y-1 active:scale-90">
            <Mail className="h-5 w-5" />
          </a>
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <p>© 2027 Alex A. Junior</p>
          <p>{time}</p>
        </div>
      </footer>
      <BookCall open={booking} onClose={() => setBooking(false)} />
    </section>
  )
}
