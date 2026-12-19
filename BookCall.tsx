import { useEffect, useMemo, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { X, CalendarDays, Check } from "lucide-react"
import Avatar from "@winkfold/avatars"

const EMAIL = "alxdept@gmail.com"
const SLOTS = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, "0")}:00`)

function nextDays(count: number) {
  const days: Date[] = []
  const d = new Date()
  while (days.length < count) {
    d.setDate(d.getDate() + 1)
    days.push(new Date(d))
  }
  return days
}

export function BookCall({ open, onClose }: { open: boolean; onClose: () => void }) {
  const days = useMemo(() => nextDays(7), [])
  const [day, setDay] = useState(0)
  const [slot, setSlot] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [note, setNote] = useState("")
  const [sent, setSent] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    if (!open) window.setTimeout(() => setSent(false), 300)
  }, [open])

  const dayLabel = days[day].toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
  const valid = name.trim() && /\S+@\S+\.\S+/.test(email) && slot

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!valid) return
    const subject = `Meeting request — ${dayLabel} at ${slot} IST`
    const body = `Hi Alex,\n\nI'd like to book a 30-min call.\n\nName: ${name}\nEmail: ${email}\nWhen: ${dayLabel}, ${slot} IST\n\n${note}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-[90] bg-foreground/30 backdrop-blur-[2px]" />
          <div className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center px-4">
            <motion.div
              role="dialog"
              aria-label="Book a call"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              className="pointer-events-auto max-h-[82vh] w-full max-w-[380px] overflow-y-auto rounded-[28px] bg-background p-5 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <Avatar name={name.trim() || "Alex A. Junior"} variant="blocks" shape="squircle" size={42} motion="always" aria-hidden="true" />
                  <div>
                    <h2 className="text-[17px] font-medium text-foreground">Book a meeting call</h2>
                    <p className="text-[13px] text-muted-foreground">30 min · Google Meet · IST</p>
                  </div>
                </div>
                <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-card active:scale-90"><X className="h-4 w-4" /></button>
              </div>

              {sent ? (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-8 text-center">
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.1 }} className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Check className="h-7 w-7" />
                  </motion.span>
                  <h3 className="mt-4 text-[18px] font-medium text-foreground">Request ready to send</h3>
                  <p className="mt-1 text-[14px] leading-[21px] text-muted-foreground">Your email app opened with the details for {dayLabel} at {slot}. Hit send and Alex will confirm with a calendar invite.</p>
                  <button type="button" onClick={onClose} className="mt-6 h-11 rounded-full bg-foreground px-6 text-[14px] font-medium text-background active:scale-95">Done</button>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="mt-5">
                  <p className="flex items-center gap-1.5 text-[13px] font-medium text-foreground"><CalendarDays className="h-3.5 w-3.5" /> Pick a day</p>
                  <div className="mt-2 grid grid-cols-7 gap-1">
                    {days.map((d, index) => (
                      <button
                        key={index}
                        type="button"
                        aria-pressed={day === index}
                        onClick={() => setDay(index)}
                        className="flex flex-col items-center rounded-[12px] bg-card py-2 text-foreground transition-colors aria-pressed:bg-foreground aria-pressed:text-background"
                      >
                        <span className="text-[11px] opacity-60">{d.toLocaleDateString("en-GB", { weekday: "short" })}</span>
                        <span className="text-[16px] font-medium">{d.getDate()}</span>
                      </button>
                    ))}
                  </div>

                  <p className="mt-4 text-[13px] font-medium text-foreground">Pick a time (IST · any hour, 24/7)</p>
                  <div className="mt-2 grid max-h-[148px] grid-cols-4 gap-1.5 overflow-y-auto pr-1">
                    {SLOTS.map((s, index) => (
                      <button
                        key={index}
                        type="button"
                        aria-pressed={slot === s}
                        onClick={() => setSlot(s)}
                        className="h-10 shrink-0 rounded-full border border-border text-[13px] text-foreground transition-colors aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground"
                      >
                        {s}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <div>
                      <label htmlFor="bc-name" className="sr-only">Your name</label>
                      <input id="bc-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="h-11 w-full rounded-[14px] bg-card px-4 text-[16px] text-foreground outline-none placeholder:text-subtle focus:ring-2 focus:ring-accent/40" />
                    </div>
                    <div>
                      <label htmlFor="bc-email" className="sr-only">Your email</label>
                      <input id="bc-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="h-11 w-full rounded-[14px] bg-card px-4 text-[16px] text-foreground outline-none placeholder:text-subtle focus:ring-2 focus:ring-accent/40" />
                    </div>
                    <div>
                      <label htmlFor="bc-note" className="sr-only">What would you like to discuss?</label>
                      <textarea id="bc-note" value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="What should we talk about?" className="w-full resize-none rounded-[14px] bg-card px-4 py-3 text-[16px] text-foreground outline-none placeholder:text-subtle focus:ring-2 focus:ring-accent/40" />
                    </div>
                  </div>

                  <button type="submit" disabled={!valid} className="mt-4 h-12 w-full rounded-full bg-foreground text-[15px] font-medium text-background transition-all active:scale-[0.98] disabled:opacity-30">
                    {slot ? `Book ${dayLabel} · ${slot}` : "Book call"}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  )
}
