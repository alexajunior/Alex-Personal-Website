import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "framer-motion"
import { Gamepad2, X, RotateCcw } from "lucide-react"

type Phase = "ready" | "playing" | "over"

const W = 360
const H = 170
const GROUND = 140

const SLIDE = 112

export function GameIsland() {
  const [open, setOpen] = useState(false)
  const [slide, setSlide] = useState(0)
  const dragged = useRef(false)

  useEffect(() => {
    if (open) return
    const id = window.setInterval(() => setSlide((s) => (s === 0 ? 1 : 0)), 3500)
    return () => window.clearInterval(id)
  }, [open, slide])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    const onOpen = () => setOpen(true)
    window.addEventListener("keydown", onKey)
    window.addEventListener("open-game", onOpen)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("open-game", onOpen)
    }
  }, [])

  return (
    <>
      {!open && (
        <motion.div
          layoutId="game-island"
          style={{ borderRadius: 999 }}
          className="relative h-10 w-[112px] overflow-hidden bg-foreground text-background"
        >
          <motion.div
            drag="x"
            dragConstraints={{ left: -SLIDE, right: 0 }}
            dragElastic={0.2}
            onDragStart={() => { dragged.current = false }}
            onDrag={(_, info) => { if (Math.abs(info.offset.x) > 8) dragged.current = true }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -20) setSlide(1)
              else if (info.offset.x > 20) setSlide(0)
              window.setTimeout(() => { dragged.current = false }, 50)
            }}
            animate={{ x: -slide * SLIDE }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="flex h-full w-[224px] cursor-grab touch-pan-y active:cursor-grabbing"
          >
        <button
          type="button"
          onClick={() => { if (!dragged.current) setOpen(true) }}
          aria-label="Open mini game"
          className="flex h-full w-[112px] shrink-0 items-center justify-center gap-2 pb-1 transition-transform active:scale-95"
        >
          <span className="flex items-center gap-2">
            <Gamepad2 className="h-4 w-4 animate-[wiggle_2.4s_ease-in-out_infinite] text-[#3fbf6f]" />
            <span className="flex items-end gap-[2px]" aria-hidden="true">
              <span className="h-1.5 w-[3px] animate-[eq_0.9s_ease-in-out_infinite] rounded-full bg-background/70" />
              <span className="h-2.5 w-[3px] animate-[eq_0.9s_ease-in-out_0.15s_infinite] rounded-full bg-background/70" />
              <span className="h-2 w-[3px] animate-[eq_0.9s_ease-in-out_0.3s_infinite] rounded-full bg-background/70" />
            </span>
            <span className="text-[12px] font-medium">Play</span>
          </span>
        </button>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            if (dragged.current) return
            document.getElementById("copy-email")?.scrollIntoView({ behavior: "smooth", block: "center" })
            window.dispatchEvent(new Event("highlight-copy"))
          }}
          draggable={false}
          className="flex h-full w-[112px] shrink-0 items-center justify-center gap-2 pb-1 transition-transform active:scale-95"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3fbf6f] opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#3fbf6f]" />
          </span>
          <span className="text-[12px] font-medium">Hire me</span>
        </a>
          </motion.div>
          <span className="pointer-events-none absolute bottom-[4px] left-1/2 flex -translate-x-1/2 gap-1" aria-hidden="true">
            <span data-active={slide === 0} className="h-[3px] w-[3px] rounded-full bg-background/30 transition-all data-[active=true]:w-2.5 data-[active=true]:bg-[#3fbf6f]" />
            <span data-active={slide === 1} className="h-[3px] w-[3px] rounded-full bg-background/30 transition-all data-[active=true]:w-2.5 data-[active=true]:bg-[#3fbf6f]" />
          </span>
        </motion.div>
      )}

      {createPortal(
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[70] bg-foreground/30 backdrop-blur-[2px]"
            />
            <motion.div
              key="panel"
              layoutId="game-island"
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              style={{ borderRadius: 32 }}
              className="fixed top-16 left-1/2 z-[80] w-[min(94vw,400px)] -translate-x-1/2 overflow-hidden bg-foreground p-4 text-background shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]"
              role="dialog"
              aria-label="Bug Runner mini game"
            >
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <Runner onClose={() => setOpen(false)} />
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </>
  )
}

function Runner({ onClose }: { onClose: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [phase, setPhase] = useState<Phase>("ready")
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => Number(localStorage.getItem("alx-best") || 0))
  const state = useRef({ y: 0, vy: 0, obstacles: [] as { x: number; w: number; h: number }[], speed: 4, t: 0, score: 0, phase: "ready" as Phase })

  const jump = useCallback(() => {
    const s = state.current
    if (s.phase === "over") return
    if (s.phase === "ready") {
      s.phase = "playing"
      setPhase("playing")
    }
    if (s.y === 0) s.vy = 10.5
  }, [])

  const restart = useCallback(() => {
    state.current = { y: 0, vy: 0, obstacles: [], speed: 4, t: 0, score: 0, phase: "playing" }
    setScore(0)
    setPhase("playing")
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.key === "ArrowUp") {
        e.preventDefault()
        if (state.current.phase === "over") restart()
        else jump()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [jump, restart])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    let raf = 0
    const green = "#3fbf6f"

    const loop = () => {
      const s = state.current
      if (s.phase === "playing") {
        s.t += 1
        s.vy -= 0.62
        s.y = Math.max(0, s.y + s.vy)
        if (s.y === 0) s.vy = 0
        s.speed = 4 + s.t / 600
        const last = s.obstacles[s.obstacles.length - 1]
        if (!last || last.x < W - 140 - Math.random() * 160) {
          if (Math.random() < 0.03) s.obstacles.push({ x: W + 10, w: 14 + Math.random() * 10, h: 16 + Math.random() * 18 })
        }
        s.obstacles.forEach((o) => (o.x -= s.speed))
        s.obstacles = s.obstacles.filter((o) => o.x + o.w > -10)
        if (s.t % 6 === 0) {
          s.score += 1
          setScore(s.score)
        }
        const px = 40, pw = 22, ph = 24, py = GROUND - ph - s.y
        for (const o of s.obstacles) {
          if (px + pw - 4 > o.x && px + 4 < o.x + o.w && py + ph > GROUND - o.h + 3) {
            s.phase = "over"
            setPhase("over")
            setBest((b) => {
              const nb = Math.max(b, s.score)
              localStorage.setItem("alx-best", String(nb))
              return nb
            })
          }
        }
      }

      ctx.clearRect(0, 0, W, H)
      // ground dots
      ctx.fillStyle = "rgba(255,255,255,0.25)"
      const off = (s.t * s.speed) % 12
      for (let x = -off; x < W; x += 12) ctx.fillRect(x, GROUND + 4, 6, 2)
      ctx.fillRect(0, GROUND, W, 1)
      // player: tiny laptop dev
      const py = GROUND - 24 - s.y
      ctx.fillStyle = "#ffffff"
      ctx.fillRect(40, py, 22, 16)
      ctx.fillStyle = "#141414"
      ctx.fillRect(43, py + 3, 16, 10)
      ctx.fillStyle = green
      ctx.fillRect(46, py + 6, 3, 3)
      ctx.fillRect(53, py + 6, 3, 3)
      ctx.fillStyle = "#ffffff"
      ctx.fillRect(36, py + 17, 30, 4)
      const leg = s.y === 0 && s.phase === "playing" && Math.floor(s.t / 5) % 2 === 0
      ctx.fillRect(leg ? 42 : 46, py + 21, 4, 3)
      ctx.fillRect(leg ? 56 : 52, py + 21, 4, 3)
      // bugs
      for (const o of s.obstacles) {
        ctx.fillStyle = "#ff5a4e"
        ctx.fillRect(o.x, GROUND - o.h, o.w, o.h)
        ctx.fillStyle = "#141414"
        ctx.fillRect(o.x + 3, GROUND - o.h + 4, 3, 3)
        ctx.fillRect(o.x + o.w - 6, GROUND - o.h + 4, 3, 3)
        ctx.fillStyle = "#ff5a4e"
        ctx.fillRect(o.x - 3, GROUND - o.h + 6, 3, 2)
        ctx.fillRect(o.x + o.w, GROUND - o.h + 6, 3, 2)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Gamepad2 className="h-4 w-4 text-[#3fbf6f]" />
          <h2 className="text-[15px] font-medium">Bug Runner</h2>
        </div>
        <div className="flex items-center gap-3">
          <p className="font-[family-name:var(--font-mono)] text-[12px] text-background/60">HI {String(best).padStart(4, "0")}</p>
          <output className="font-[family-name:var(--font-mono)] text-[13px] text-background">{String(score).padStart(4, "0")}</output>
          <button type="button" onClick={onClose} aria-label="Close game" className="grid h-9 w-9 place-items-center rounded-full bg-background/10 transition-transform active:scale-90">
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative mt-3 overflow-hidden rounded-[20px] bg-[#1d1d1d]">
        <canvas
          ref={canvasRef}
          onPointerDown={() => (phase === "over" ? restart() : jump())}
          className="block aspect-[360/170] w-full cursor-pointer touch-manipulation"
          style={{ width: "100%" }}
        />
        {phase === "ready" && (
          <p className="pointer-events-none absolute inset-x-0 top-6 animate-pulse text-center text-[13px] text-background/80">Tap to jump over the bugs</p>
        )}
        {phase === "over" && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-foreground/60">
            <p className="text-[18px] font-medium">Shipped a bug</p>
            <button type="button" onClick={restart} className="pointer-events-auto flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-[13px] font-medium text-accent-foreground active:scale-95">
              <RotateCcw className="h-4 w-4" /> Try again
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-center text-[12px] text-background/50">Tap or press space · Esc to close</p>
    </div>
  )
}
