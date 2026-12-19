import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { useTheme } from "next-themes"
import { AnimatePresence, motion } from "framer-motion"
import { Moon, Sun } from "lucide-react"
import { RealMoon, RealSun } from "./SkyBody"
import { Clouds } from "./WeatherEffects"

type Phase = null | "toNight" | "toDay"

const DURATION = 2.6

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [phase, setPhase] = useState<Phase>(null)
  const timers = useRef<number[]>([])
  useEffect(() => {
    setMounted(true)
    return () => timers.current.forEach((t) => window.clearTimeout(t))
  }, [])
  const dark = mounted && resolvedTheme === "dark"

  const toggle = () => {
    if (phase) return
    const next: Phase = dark ? "toDay" : "toNight"
    setPhase(next)
    document.documentElement.classList.add("theme-fade")
    timers.current = [
      window.setTimeout(() => setTheme(next === "toNight" ? "dark" : "light"), DURATION * 450),
      window.setTimeout(() => setPhase(null), DURATION * 1000),
      window.setTimeout(() => document.documentElement.classList.remove("theme-fade"), DURATION * 1000 + 1200),
    ]
  }

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label={dark ? "Switch to day mode" : "Switch to night mode"}
        aria-pressed={dark}
        className={`relative grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-card text-foreground transition-transform active:scale-90 ${className}`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={dark ? "moon" : "sun"}
            initial={{ y: 16, rotate: -90, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -16, rotate: 90, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
            className="grid place-items-center"
          >
            {dark ? <Moon className="h-4 w-4 text-[#f5c84c]" fill="currentColor" /> : <Sun className="h-4 w-4 text-[#f2a31d]" />}
          </motion.span>
        </AnimatePresence>
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {phase && (
              <motion.div
                key={phase}
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-[300] overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: DURATION, times: [0, 0.3, 0.6, 1], ease: "easeInOut" }}
              >
                {phase === "toNight" ? (
                  <>
                    <motion.div
                      className="absolute inset-0"
                      initial={{ background: "linear-gradient(180deg,#9fd4ff 0%,#fff3d6 100%)" }}
                      animate={{
                        background: [
                          "linear-gradient(180deg,#9fd4ff 0%,#fff3d6 100%)",
                          "linear-gradient(180deg,#ff9a5a 0%,#ffcf8a 100%)",
                          "linear-gradient(180deg,#3b2a6b 0%,#d9677a 100%)",
                          "linear-gradient(180deg,#05060f 0%,#141a33 100%)",
                        ],
                      }}
                      transition={{ duration: DURATION, times: [0, 0.3, 0.55, 0.8] }}
                    />
                    <motion.div
                      className="absolute left-1/2 -translate-x-1/2"
                      initial={{ top: "18%" }}
                      animate={{ top: "105%" }}
                      transition={{ duration: DURATION * 0.6, ease: [0.45, 0, 0.55, 1] }}
                    ><RealSun size={96} /></motion.div>
                    <motion.div
                      className="absolute left-[62%]"
                      initial={{ top: "110%", opacity: 0 }}
                      animate={{ top: "22%", opacity: 1 }}
                      transition={{ duration: DURATION * 0.55, delay: DURATION * 0.35, ease: [0.16, 1, 0.3, 1] }}
                    ><RealMoon size={72} /></motion.div>
                    <motion.div
                      className="absolute inset-0 bg-[radial-gradient(1.5px_1.5px_at_20%_30%,#fff,transparent),radial-gradient(1px_1px_at_70%_20%,#fff,transparent),radial-gradient(1.5px_1.5px_at_40%_60%,#fff,transparent),radial-gradient(1px_1px_at_85%_55%,#fff,transparent),radial-gradient(1px_1px_at_10%_75%,#fff,transparent),radial-gradient(1.5px_1.5px_at_55%_12%,#fff,transparent),radial-gradient(1px_1px_at_30%_88%,#fff,transparent)]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: DURATION * 0.4, delay: DURATION * 0.45 }}
                    />
                  </>
                ) : (
                  <>
                    <motion.div
                      className="absolute inset-0"
                      initial={{ background: "linear-gradient(180deg,#05060f 0%,#141a33 100%)" }}
                      animate={{
                        background: [
                          "linear-gradient(180deg,#05060f 0%,#141a33 100%)",
                          "linear-gradient(180deg,#2b2f6b 0%,#c86a8a 100%)",
                          "linear-gradient(180deg,#ffb07a 0%,#ffe2a8 100%)",
                          "linear-gradient(180deg,#9fd4ff 0%,#fff6e0 100%)",
                        ],
                      }}
                      transition={{ duration: DURATION, times: [0, 0.3, 0.55, 0.8] }}
                    />
                    <motion.div
                      className="absolute left-[62%]"
                      initial={{ top: "22%" }}
                      animate={{ top: "110%" }}
                      transition={{ duration: DURATION * 0.55, ease: [0.45, 0, 0.55, 1] }}
                    ><RealMoon size={72} /></motion.div>
                    <motion.div
                      className="absolute left-1/2 -translate-x-1/2"
                      initial={{ top: "110%" }}
                      animate={{ top: "18%" }}
                      transition={{ duration: DURATION * 0.6, delay: DURATION * 0.3, ease: [0.16, 1, 0.3, 1] }}
                    ><RealSun size={96} /></motion.div>
                  </>
                )}
                <motion.div
                  className="absolute inset-x-0 top-0 h-[55vh]"
                  initial={{ x: phase === "toNight" ? 0 : -40, opacity: 0.9 }}
                  animate={{ x: phase === "toNight" ? 60 : 0, opacity: [0.9, 1, 0.8] }}
                  transition={{ duration: DURATION, ease: "easeInOut" }}
                >
                  <Clouds dark={phase === "toNight"} dense />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  )
}
