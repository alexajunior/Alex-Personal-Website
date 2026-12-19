import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X, ArrowUp, ArrowUpRight, CalendarDays, Copy, Check, RotateCcw } from "lucide-react"
import Avatar from "@winkfold/avatars"
import { EMAIL, getReply, type Action } from "../lib/assistantBrain"
import { showToast } from "./Toast"

type Msg = { id: number; from: "bot" | "user"; text: string; actions?: Action[]; suggestions?: string[]; done?: boolean }

const WELCOME: Msg = {
  id: 0,
  from: "bot",
  text: "Hi, I’m Alex’s assistant. Ask me how he builds communities, the companies he’s worked with, his projects, availability — or book a call.",
  suggestions: ["What does a community builder do?", "Which companies?", "What are his skills?", "Is he available?"],
  done: true,
}

export function Assistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const [copied, setCopied] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([WELCOME])
  const listRef = useRef<HTMLDivElement>(null)
  const idRef = useRef(1)
  const lastIntent = useRef<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
  }, [msgs, typing])

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)").matches
    document.body.style.overflow = open && mobile ? "hidden" : ""
    if (open && !mobile) window.setTimeout(() => inputRef.current?.focus(), 250)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener("open-assistant", onOpen)
    return () => window.removeEventListener("open-assistant", onOpen)
  }, [])

  const ask = (q: string) => {
    const question = q.trim()
    if (!question || typing) return
    setMsgs((m) => [...m.map((x) => ({ ...x, suggestions: undefined })), { id: idRef.current++, from: "user", text: question, done: true }])
    setInput("")
    setTyping(true)
    const { answer, intent } = getReply(question, lastIntent.current)
    lastIntent.current = intent
    window.setTimeout(() => {
      const id = idRef.current++
      setTyping(false)
      setMsgs((m) => [...m, { id, from: "bot", text: "" }])
      let i = 0
      const timer = window.setInterval(() => {
        i += 4
        const done = i >= answer.text.length
        setMsgs((m) => m.map((msg) => (msg.id === id ? { ...msg, text: answer.text.slice(0, i), ...(done ? { actions: answer.actions, suggestions: answer.suggestions, done: true } : {}) } : msg)))
        if (done) window.clearInterval(timer)
      }, 14)
    }, 550)
  }

  const runAction = async (a: Action) => {
    if (a.type === "link") window.open(a.href, "_blank", "noopener,noreferrer")
    if (a.type === "book") {
      setOpen(false)
      window.setTimeout(() => window.dispatchEvent(new Event("open-book-call")), 250)
    }
    if (a.type === "game") {
      setOpen(false)
      window.setTimeout(() => window.dispatchEvent(new Event("open-game")), 250)
    }
    if (a.type === "scroll") {
      setOpen(false)
      window.setTimeout(() => document.getElementById(a.target)?.scrollIntoView({ behavior: "smooth", block: "start" }), 250)
    }
    if (a.type === "copy") {
      try {
        await navigator.clipboard.writeText(EMAIL)
      } catch {
        /* clipboard unavailable */
      }
      setCopied(true)
      showToast("Email copied to clipboard")
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  const reset = () => {
    lastIntent.current = null
    setMsgs([WELCOME])
  }

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            key="fab"
            onClick={() => setOpen(true)}
            aria-label="Open AI assistant"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 20, delay: 0.4 }}
            className="fixed right-5 bottom-11 z-50 flex h-14 items-center gap-2 rounded-full bg-foreground pr-5 pl-3 text-background shadow-[0_16px_32px_-12px_rgba(0,0,0,0.5)] lg:right-8 lg:bottom-8"
          >
            <span className="relative grid h-8 w-8 place-items-center">
              <Avatar avatar="doodles/beaming" name="ALX Assistant" colors={["#3fbf6f"]} shape="circle" size={32} motion="always" aria-hidden="true" />
            </span>
            <span className="text-[14px] font-medium">Ask AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <>
            <motion.div key="scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[70] bg-foreground/30 backdrop-blur-[2px] md:bg-foreground/10 md:backdrop-blur-0" />
            <motion.div
              key="sheet"
              role="dialog"
              aria-label="AI assistant"
              initial={{ y: 40, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-x-0 bottom-0 z-[80] mx-auto flex h-[80vh] max-w-[640px] origin-bottom-right flex-col rounded-t-[28px] bg-background shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.35)] md:inset-x-auto md:right-6 md:bottom-6 md:h-[min(640px,calc(100vh-48px))] md:w-[400px] md:rounded-[28px] md:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.4)] lg:right-8 lg:bottom-8"
            >
              <div className="mx-auto mt-3 h-1 w-9 rounded-full bg-border md:hidden" />
              <div className="flex items-center justify-between px-5 pt-3 pb-3 md:pt-5">
                <div className="flex items-center gap-3">
                  <Avatar avatar="doodles/beaming" name="ALX Assistant" colors={["#3fbf6f"]} shape="circle" size={40} motion="always" interactive aria-hidden="true" />
                  <div>
                    <h2 className="text-[15px] font-medium text-foreground">ALX Assistant</h2>
                    <p className="flex items-center gap-1.5 text-[12px] text-muted-foreground"><span className="h-1.5 w-1.5 rounded-full bg-accent" />Online</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button type="button" onClick={reset} aria-label="Restart conversation" className="grid h-10 w-10 place-items-center rounded-full bg-card transition-transform active:scale-90"><RotateCcw className="h-4 w-4" /></button>
                  <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="grid h-10 w-10 place-items-center rounded-full bg-card transition-transform active:scale-90"><X className="h-4 w-4" /></button>
                </div>
              </div>

              <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto border-t border-border px-5 py-4" aria-live="polite">
                {msgs.map((m, index) => (
                  <motion.div key={m.id} data-index={index} initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}>
                    <div data-from={m.from} className="flex items-end gap-2 data-[from=user]:justify-end">
                      {m.from === "bot" && <Avatar avatar="doodles/beaming" name="ALX Assistant" colors={["#3fbf6f"]} shape="circle" size={24} motion="off" aria-hidden="true" className="shrink-0" />}
                      <p data-from={m.from} className="max-w-[82%] rounded-[20px] rounded-bl-[6px] bg-card px-4 py-2.5 text-[15px] leading-[22px] whitespace-pre-line text-foreground data-[from=user]:rounded-[20px] data-[from=user]:rounded-br-[6px] data-[from=user]:bg-foreground data-[from=user]:text-background">{m.text}</p>
                    </div>
                    {m.done && m.actions && m.actions.length > 0 && (
                      <div className="mt-2 ml-8 flex flex-wrap gap-1.5">
                        {m.actions.map((a, ai) => (
                          <button key={ai} type="button" onClick={() => runAction(a)} className="flex h-8 items-center gap-1.5 rounded-full bg-foreground px-3 text-[12px] font-medium text-background transition-transform active:scale-95">
                            {a.type === "book" && <CalendarDays className="h-3.5 w-3.5 text-accent" />}
                            {a.type === "copy" && (copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5 text-accent" />)}
                            {(a.type === "link" || a.type === "scroll" || a.type === "game") && <ArrowUpRight className="h-3.5 w-3.5 text-accent" />}
                            {a.type === "copy" && copied ? "Copied" : a.label}
                          </button>
                        ))}
                      </div>
                    )}
                    {m.done && m.suggestions && m.suggestions.length > 0 && (
                      <div className="mt-2 ml-8 flex flex-wrap gap-1.5">
                        {m.suggestions.map((s, si) => (
                          <button key={si} type="button" onClick={() => ask(s)} className="h-8 rounded-full border border-border bg-background px-3 text-[12px] text-foreground transition-colors hover:bg-card active:scale-95">{s}</button>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
                {typing && (
                  <div className="flex items-end gap-2">
                    <Avatar avatar="doodles/beaming" name="ALX Assistant" colors={["#3fbf6f"]} shape="circle" size={24} motion="off" aria-hidden="true" className="shrink-0" />
                    <p className="flex gap-1 rounded-[20px] rounded-bl-[6px] bg-card px-4 py-3.5" aria-label="Assistant is typing">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-subtle" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-subtle [animation-delay:0.15s]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-subtle [animation-delay:0.3s]" />
                    </p>
                  </div>
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  ask(input)
                }}
                className="flex items-center gap-2 border-t border-border px-5 pt-3 pb-10 md:pb-5"
              >
                <label htmlFor="assistant-input" className="sr-only">Ask a question</label>
                <input
                  ref={inputRef}
                  id="assistant-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Alex…"
                  autoComplete="off"
                  className="h-12 flex-1 rounded-full bg-card px-5 text-[16px] text-foreground outline-none placeholder:text-subtle focus:ring-2 focus:ring-accent/40"
                />
                <button type="submit" aria-label="Send" disabled={!input.trim() || typing} className="grid h-12 w-12 place-items-center rounded-full bg-foreground text-background transition-transform active:scale-90 disabled:opacity-30">
                  <ArrowUp className="h-5 w-5" />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
