import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { AnimatePresence, motion } from "framer-motion"

export function RealSun({ size = 96 }: { size?: number }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div className="absolute -inset-[45%] animate-[spin_40s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,rgba(255,200,90,0)_0deg,rgba(255,200,90,0.35)_10deg,rgba(255,200,90,0)_20deg,rgba(255,200,90,0)_30deg,rgba(255,200,90,0.3)_40deg,rgba(255,200,90,0)_50deg,rgba(255,200,90,0)_60deg,rgba(255,200,90,0.35)_70deg,rgba(255,200,90,0)_80deg,rgba(255,200,90,0)_90deg,rgba(255,200,90,0.3)_100deg,rgba(255,200,90,0)_110deg,rgba(255,200,90,0)_120deg,rgba(255,200,90,0.35)_130deg,rgba(255,200,90,0)_140deg,rgba(255,200,90,0)_150deg,rgba(255,200,90,0.3)_160deg,rgba(255,200,90,0)_170deg,rgba(255,200,90,0)_180deg,rgba(255,200,90,0.35)_190deg,rgba(255,200,90,0)_200deg,rgba(255,200,90,0)_210deg,rgba(255,200,90,0.3)_220deg,rgba(255,200,90,0)_230deg,rgba(255,200,90,0)_240deg,rgba(255,200,90,0.35)_250deg,rgba(255,200,90,0)_260deg,rgba(255,200,90,0)_270deg,rgba(255,200,90,0.3)_280deg,rgba(255,200,90,0)_290deg,rgba(255,200,90,0)_300deg,rgba(255,200,90,0.35)_310deg,rgba(255,200,90,0)_320deg,rgba(255,200,90,0)_330deg,rgba(255,200,90,0.3)_340deg,rgba(255,200,90,0)_350deg)] [mask-image:radial-gradient(circle,black_30%,transparent_70%)]" />
      <div className="absolute -inset-[30%] animate-pulse rounded-full bg-[radial-gradient(circle,rgba(255,196,80,0.55)_0%,rgba(255,160,40,0.18)_45%,transparent_70%)]" />
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_38%_35%,#fffbe6_0%,#ffe27a_25%,#ffb733_60%,#f2871b_85%,#e06a10_100%)] shadow-[0_0_40px_10px_rgba(255,170,50,0.55),inset_-6px_-8px_18px_rgba(200,80,0,0.35)]" />
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_60%_70%,rgba(255,255,255,0)_40%,rgba(255,140,0,0.25)_100%)] mix-blend-multiply" />
    </div>
  )
}

export function RealMoon({ size = 72 }: { size?: number }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div className="absolute -inset-[40%] rounded-full bg-[radial-gradient(circle,rgba(220,225,255,0.28)_0%,rgba(180,190,255,0.08)_45%,transparent_70%)]" />
      <div className="absolute inset-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_32%,#fbfbf6_0%,#e4e3da_35%,#c4c3ba_65%,#9e9d96_100%)] shadow-[0_0_30px_6px_rgba(210,215,255,0.35),inset_-10px_-10px_20px_rgba(40,40,60,0.45)]">
        <span className="absolute top-[18%] left-[22%] h-[22%] w-[24%] rounded-full bg-[radial-gradient(circle_at_40%_40%,#b3b2aa,#9b9a92)] opacity-70 shadow-[inset_1px_1px_2px_rgba(0,0,0,0.25)]" />
        <span className="absolute top-[48%] left-[50%] h-[30%] w-[32%] rounded-full bg-[radial-gradient(circle_at_40%_40%,#aeada5,#94938b)] opacity-60 shadow-[inset_1px_1px_3px_rgba(0,0,0,0.25)]" />
        <span className="absolute top-[60%] left-[18%] h-[14%] w-[14%] rounded-full bg-[#a7a69e] opacity-70 shadow-[inset_1px_1px_2px_rgba(0,0,0,0.3)]" />
        <span className="absolute top-[26%] left-[62%] h-[10%] w-[10%] rounded-full bg-[#a9a8a0] opacity-70 shadow-[inset_1px_1px_2px_rgba(0,0,0,0.3)]" />
        <span className="absolute top-[38%] left-[34%] h-[9%] w-[9%] rounded-full bg-[#b0afa7] opacity-60" />
        <span className="absolute top-[78%] left-[44%] h-[8%] w-[8%] rounded-full bg-[#a5a49c] opacity-60" />
        <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_75%_75%,rgba(20,20,40,0.35),transparent_55%)]" />
      </div>
    </div>
  )
}

export function SkyBody() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  const dark = resolvedTheme === "dark"

  return (
    <div className="pointer-events-none absolute top-6 right-4 z-0 lg:top-12 lg:right-12" aria-hidden="true">
      <AnimatePresence mode="wait">
        {dark ? (
          <motion.div
            key="moon"
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: [0, -6, 0], scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.8 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 1.2 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
          >
            <RealMoon size={64} />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: [0, -6, 0], scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.8 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 1.2 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
          >
            <RealSun size={60} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
