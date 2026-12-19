import { useEffect, useRef, useState } from "react"
import { animate, motion, useAnimationControls, useMotionValue } from "framer-motion"

type Pt = [number, number]

function makeWave(ys: number[]) {
  const n = ys.length - 1
  const step = 720 / n
  const pts: Pt[] = []
  for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) pts.push([k * 720 + i * step, ys[i]])
  pts.push([1440, ys[0]])
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0: Pt = pts[i - 1] ?? [pts[i][0] - step, ys[n - 1]]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3: Pt = pts[i + 2] ?? [p2[0] + step, ys[1]]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return { crest: d, fill: `${d} V100 H0 Z` }
}

const FAR = makeWave([34, 28, 31, 24, 30, 27, 33, 26, 34])
const BACK = makeWave([40, 22, 30, 12, 26, 37, 17, 31, 40])
const MID = makeWave([36, 19, 9, 25, 39, 27, 11, 30, 36])
const FRONT = makeWave([30, 11, 26, 42, 21, 7, 29, 36, 30])

const SPRAY = [
  { x: -34, y: 30 },
  { x: -20, y: 44 },
  { x: -6, y: 52 },
  { x: 10, y: 48 },
  { x: 24, y: 40 },
  { x: 36, y: 26 },
]

function Dolphin() {
  return (
    <svg viewBox="0 0 60 30" className="h-full w-full">
      <path d="M6 17 C14 9 30 5 44 9 C49 10.5 53 12 58 12.5 C54 14 50 15.5 45 16 C36 19 22 20 12 18.5 L5 23 L7 17.5 L1 13 Z" fill="#6b8fa8" />
      <path d="M14 18 C24 19.5 36 18.5 45 16 C38 17.4 26 17.8 14 18 Z" fill="#dfe9ef" />
      <path d="M27 7.4 L31.5 1 L35 7.4 Z" fill="#557a93" />
      <path d="M30 17.5 L27 23 L34.5 18 Z" fill="#557a93" />
      <circle cx="47.5" cy="11" r="0.9" fill="#1a1a1a" />
    </svg>
  )
}

function Fish({ body }: { body: string }) {
  return (
    <svg viewBox="0 0 24 14" className="h-full w-full">
      <path d="M6 7 L0 2 L1.5 7 L0 12 Z" fill={body} />
      <ellipse cx="13.5" cy="7" rx="8.5" ry="4.6" fill={body} />
      <path d="M11 2.8 Q12.5 7 11 11.2" fill="none" stroke="white" strokeOpacity="0.8" strokeWidth="1.2" />
      <circle cx="18.6" cy="6" r="1" fill="#1a1a1a" />
    </svg>
  )
}

export function Sea() {
  const box = useRef<HTMLDivElement>(null)
  const x = useMotionValue(60)
  const [bounds, setBounds] = useState({ left: 0, right: 300 })
  const [dir, setDir] = useState<"left" | "right">("right")
  const [splash, setSplash] = useState(0)
  const lastDrag = useRef(0)
  const busy = useRef(false)
  const jump = useAnimationControls()

  useEffect(() => {
    const el = box.current
    if (!el) return
    const measure = () => {
      const right = Math.max(0, el.clientWidth - 100)
      setBounds({ left: 0, right })
      if (x.get() > right) x.set(right)
    }
    measure()
    x.set(Math.round(el.clientWidth * 0.2))
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [x])

  const doJump = async () => {
    if (busy.current) return
    busy.current = true
    await jump.start({
      y: [0, -54, 0],
      rotate: [0, dir === "right" ? -14 : 14, 0],
      transition: { duration: 0.75, times: [0, 0.45, 1], ease: [0.33, 1, 0.68, 1] as const },
    })
    setSplash((s) => s + 1)
    busy.current = false
  }

  const paddle = (d: number) => {
    setDir(d < 0 ? "left" : "right")
    const next = Math.min(bounds.right, Math.max(bounds.left, x.get() + d))
    animate(x, next, { type: "spring", stiffness: 240, damping: 28 })
  }

  return (
    <section aria-label="Surf the sea" className="relative z-[2] mt-4 overflow-hidden bg-gradient-to-b from-transparent via-transparent to-[var(--sea-sky)]">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <linearGradient id="sea-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--sea-far-a)" }} />
            <stop offset="1" style={{ stopColor: "var(--sea-far-b)" }} />
          </linearGradient>
          <linearGradient id="sea-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--sea-back-a)" }} />
            <stop offset="1" style={{ stopColor: "var(--sea-back-b)" }} />
          </linearGradient>
          <linearGradient id="sea-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--sea-mid-a)" }} />
            <stop offset="1" style={{ stopColor: "var(--sea-mid-b)" }} />
          </linearGradient>
          <linearGradient id="sea-front" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--sea-front-a)" }} />
            <stop offset="1" style={{ stopColor: "var(--sea-front-b)" }} />
          </linearGradient>
          <linearGradient id="surf-board" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#ffe7a8" />
          </linearGradient>
        </defs>
      </svg>

      <div ref={box} className="relative mt-6 h-[290px]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[190px] animate-[waveBob_7s_ease-in-out_infinite]">
          <div className="h-full w-[200%] animate-[waveSlide_34s_linear_infinite]">
            <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path d={FAR.fill} fill="url(#sea-far)" />
              <path d={FAR.crest} fill="none" stroke="white" strokeOpacity="0.45" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>

        <span className="pointer-events-none absolute top-[128px] left-[12%] h-[3px] w-[3px] animate-[twinkle_2.6s_ease-in-out_infinite] rounded-full bg-white" />
        <span className="pointer-events-none absolute top-[140px] left-[34%] h-[2px] w-[6px] animate-[twinkle_3.4s_ease-in-out_infinite] rounded-full bg-white" />
        <span className="pointer-events-none absolute top-[122px] left-[58%] h-[3px] w-[3px] animate-[twinkle_2.1s_ease-in-out_infinite] rounded-full bg-white" />
        <span className="pointer-events-none absolute top-[146px] left-[72%] h-[2px] w-[8px] animate-[twinkle_3s_ease-in-out_infinite] rounded-full bg-white" />
        <span className="pointer-events-none absolute top-[132px] left-[88%] h-[3px] w-[3px] animate-[twinkle_2.8s_ease-in-out_infinite] rounded-full bg-white" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[160px] animate-[waveBob_5.5s_ease-in-out_infinite_reverse]">
          <div className="h-full w-[200%] animate-[waveSlide_21s_linear_infinite_reverse]">
            <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path d={BACK.fill} fill="url(#sea-back)" />
              <path d={BACK.crest} fill="none" stroke="white" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="14 10 4 12" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-[95px] left-[12%] h-[30px] w-[60px] animate-[dolphinLeap_6s_ease-in-out_infinite]" aria-hidden="true">
          <Dolphin />
        </div>
        <div className="pointer-events-none absolute bottom-[92px] left-[4%] h-[24px] w-[48px] animate-[dolphinLeap_6s_ease-in-out_0.45s_infinite]" aria-hidden="true">
          <Dolphin />
        </div>
        <div className="pointer-events-none absolute bottom-[98px] left-[58%] -scale-x-100" aria-hidden="true">
          <div className="h-[34px] w-[68px] animate-[dolphinLeap_7.5s_ease-in-out_2.2s_infinite]">
            <Dolphin />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[132px] animate-[waveBob_4.5s_ease-in-out_infinite]">
          <div className="h-full w-[200%] animate-[waveSlide_13s_linear_infinite]">
            <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path d={MID.fill} fill="url(#sea-mid)" />
              <path d={MID.crest} fill="none" stroke="white" strokeOpacity="0.75" strokeWidth="3" strokeDasharray="22 8 6 14 2 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>

        <motion.button
          type="button"
          aria-label="Surfer: drag to ride, tap or press Space to jump, arrow keys to paddle"
          drag="x"
          dragConstraints={{ left: bounds.left, right: bounds.right }}
          dragElastic={0.08}
          style={{ x }}
          onDrag={(_, info) => {
            if (Math.abs(info.delta.x) > 0.4) setDir(info.delta.x < 0 ? "left" : "right")
          }}
          onDragEnd={() => {
            lastDrag.current = Date.now()
          }}
          onClick={() => {
            if (Date.now() - lastDrag.current < 200) return
            doJump()
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault()
              paddle(-48)
            } else if (e.key === "ArrowRight") {
              e.preventDefault()
              paddle(48)
            }
          }}
          className="absolute bottom-[70px] left-0 z-20 h-[110px] w-[100px] cursor-grab touch-none rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing"
        >
          <motion.div animate={jump} className="h-full w-full">
            <div className="h-full w-full animate-[surfBob_2.6s_ease-in-out_infinite]">
              <svg data-dir={dir} viewBox="0 0 100 110" className="h-full w-full transition-transform duration-300 data-[dir=left]:-scale-x-100" aria-hidden="true">
                <ellipse cx="50" cy="104" rx="46" ry="4" fill="white" fillOpacity="0.55" />
                <path d="M4 99 Q50 90 94 95 Q99 97.5 94 100.5 Q50 105 8 102 Q2 101 4 99Z" fill="url(#surf-board)" stroke="#0b4a75" strokeOpacity="0.25" strokeWidth="0.6" />
                <path d="M10 99.6 Q50 95 90 97.6" fill="none" stroke="#e8643c" strokeWidth="1.6" strokeLinecap="round" />

                <path d="M45 60 L35 76" stroke="#162433" strokeWidth="8.5" strokeLinecap="round" />
                <path d="M35 76 L30 94" stroke="#162433" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="29" cy="96" rx="5" ry="2.2" fill="#6f4220" />

                <path d="M53 60 L64 73" stroke="#1d2b3a" strokeWidth="8.5" strokeLinecap="round" />
                <path d="M64 73 L69 93" stroke="#1d2b3a" strokeWidth="7" strokeLinecap="round" />
                <ellipse cx="71" cy="95.5" rx="5.2" ry="2.2" fill="#7a4a20" />

                <path d="M45 38 L35 46" stroke="#162433" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M35 46 L23 45" stroke="#6f4220" strokeWidth="4.2" strokeLinecap="round" />
                <circle cx="21.5" cy="45" r="2.6" fill="#6f4220" />

                <path d="M42.5 36 Q50 31.5 58.5 35.5 Q59.5 48 56.5 61 Q50 64.5 44 61 Q41 48 42.5 36Z" fill="#1d2b3a" />
                <path d="M57.6 38 Q58 50 55.6 60.5" fill="none" stroke="#3fbf6f" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M44 61 Q50 64.5 56.5 61 L56 64.5 Q50 67.5 44.5 64.5Z" fill="#0f1a26" />

                <path d="M56 38 L67 44" stroke="#1d2b3a" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M67 44 L79 38" stroke="#8d5524" strokeWidth="4.2" strokeLinecap="round" />
                <circle cx="80.5" cy="37.2" r="2.6" fill="#8d5524" />

                <path d="M48 29 L48.5 34 L53.5 34 L53 29Z" fill="#7a4a20" />
                <ellipse cx="51.5" cy="22" rx="7" ry="8" fill="#8d5524" />
                <path d="M58 20.5 Q60.4 22.6 58.4 24.4" fill="#8d5524" />
                <ellipse cx="47.6" cy="22.8" rx="1.4" ry="2" fill="#7a4a20" />
                <circle cx="55.4" cy="20.6" r="0.9" fill="#1a1a1a" />
                <path d="M54 26.4 Q56 27.4 57.4 26.2" fill="none" stroke="#5a3214" strokeWidth="0.8" strokeLinecap="round" />
                <path d="M44.4 21 Q43.6 13.4 51 13 Q58.6 12.8 59 19 Q55.4 16.6 51.6 17.6 Q48 18.6 47.6 22 Q45.6 22.6 44.4 21Z" fill="#141414" />
                <circle cx="46.4" cy="15.6" r="2.2" fill="#141414" />
                <circle cx="50.6" cy="13.4" r="2.2" fill="#141414" />
                <circle cx="55" cy="13.8" r="2" fill="#141414" />
              </svg>
            </div>
          </motion.div>
          {splash > 0 && (
            <span key={splash} className="pointer-events-none absolute bottom-0 left-1/2 block">
              <span className="absolute -bottom-1 left-[-40px] h-4 w-20 animate-[splash_0.6s_ease-out_forwards] rounded-full border-2 border-white/80" />
              {SPRAY.map((s, i) => (
                <motion.span
                  key={i}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                  animate={{ x: s.x, y: [0, -s.y, 6], opacity: [1, 1, 0], scale: 0.6 }}
                  transition={{ duration: 0.7, ease: [0.2, 0.8, 0.4, 1] as const }}
                  className="absolute bottom-0 left-0 block h-[5px] w-[5px] rounded-full bg-white"
                />
              ))}
            </span>
          )}
        </motion.button>

        <div className="pointer-events-none absolute bottom-[50px] left-[30%] z-[25] h-[13px] w-[22px] animate-[fishHop_3.2s_ease-in-out_0.6s_infinite]" aria-hidden="true">
          <Fish body="#ff8a3d" />
        </div>
        <div className="pointer-events-none absolute bottom-[54px] left-[46%] z-[25] h-[11px] w-[19px] animate-[fishHop_3.8s_ease-in-out_1.9s_infinite]" aria-hidden="true">
          <Fish body="#ffd23f" />
        </div>
        <div className="pointer-events-none absolute bottom-[48px] left-[84%] z-[25] -scale-x-100" aria-hidden="true">
          <div className="h-[13px] w-[22px] animate-[fishHop_3.5s_ease-in-out_1.1s_infinite]">
            <Fish body="#ff5f7e" />
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-[52px] left-[70%] z-[25] -scale-x-100" aria-hidden="true">
          <div className="h-[10px] w-[17px] animate-[fishHop_4.2s_ease-in-out_2.8s_infinite]">
            <Fish body="#ff8a3d" />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[96px] animate-[waveBob_3.8s_ease-in-out_infinite_reverse]">
          <div className="h-full w-[200%] animate-[waveSlide_9s_linear_infinite]">
            <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path d={FRONT.fill} fill="url(#sea-front)" />
              <path d={FRONT.crest} fill="none" stroke="white" strokeOpacity="0.9" strokeWidth="3.5" strokeDasharray="30 6 10 12 4 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path d={FRONT.crest} fill="none" stroke="white" strokeOpacity="0.35" strokeWidth="8" strokeDasharray="2 18" strokeLinecap="round" vectorEffect="non-scaling-stroke" transform="translate(0 6)" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
