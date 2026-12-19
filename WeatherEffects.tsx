import { useMemo } from "react"
import { useTheme } from "next-themes"
import { useWeather, type WeatherKind } from "../lib/useWeather"

function Cloud({ className, dark }: { className: string; dark: boolean }) {
  return (
    <div className={`absolute ${className}`}>
      <div className="relative h-full w-full">
        <span data-dark={dark} className="absolute bottom-0 left-0 h-[55%] w-full rounded-full bg-[#e2e9f2]/90 blur-[2px] data-[dark=true]:bg-[#3a3f55]/70" />
        <span data-dark={dark} className="absolute bottom-[25%] left-[15%] h-[70%] w-[45%] rounded-full bg-[#e9eff6]/95 blur-[2px] data-[dark=true]:bg-[#3a3f55]/75" />
        <span data-dark={dark} className="absolute bottom-[20%] left-[42%] h-[85%] w-[42%] rounded-full bg-[#eef3f8] blur-[2px] data-[dark=true]:bg-[#434862]/75" />
      </div>
    </div>
  )
}

export function Clouds({ dark, dense = false }: { dark: boolean; dense?: boolean }) {
  return (
    <>
      <Cloud dark={dark} className="top-[8%] h-16 w-40 animate-[cloudDrift_70s_linear_infinite] [animation-delay:-10s]" />
      <Cloud dark={dark} className="top-[22%] h-12 w-28 animate-[cloudDrift_55s_linear_infinite] [animation-delay:-35s] opacity-80" />
      <Cloud dark={dark} className="top-[4%] h-20 w-52 animate-[cloudDrift_90s_linear_infinite] [animation-delay:-60s] opacity-90" />
      {dense && (
        <>
          <Cloud dark={dark} className="top-[14%] h-24 w-60 animate-[cloudDrift_80s_linear_infinite] [animation-delay:-25s]" />
          <Cloud dark={dark} className="top-[30%] h-14 w-36 animate-[cloudDrift_60s_linear_infinite] [animation-delay:-48s] opacity-70" />
        </>
      )}
    </>
  )
}

function Rain({ heavy }: { heavy: boolean }) {
  const drops = useMemo(
    () => Array.from({ length: heavy ? 90 : 45 }, () => ({ left: Math.random() * 100, delay: Math.random() * 2, dur: 0.55 + Math.random() * 0.5, h: 12 + Math.random() * 14 })),
    [heavy],
  )
  return (
    <>
      {drops.map((d, index) => (
        <span
          key={index}
          className="absolute -top-8 w-px animate-[rainFall_linear_infinite] bg-gradient-to-b from-transparent to-[#7fa8d6] opacity-70 dark:to-[#9ec3ff]"
          style={{ left: `${d.left}%`, height: d.h, animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s` }}
        />
      ))}
    </>
  )
}

function Snow() {
  const flakes = useMemo(() => Array.from({ length: 60 }, () => ({ left: Math.random() * 100, delay: Math.random() * 8, dur: 6 + Math.random() * 6, size: 2 + Math.random() * 4 })), [])
  return (
    <>
      {flakes.map((f, index) => (
        <span
          key={index}
          className="absolute -top-4 animate-[snowFall_linear_infinite] rounded-full bg-white shadow-[0_0_4px_rgba(150,170,200,0.8)]"
          style={{ left: `${f.left}%`, width: f.size, height: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s` }}
        />
      ))}
    </>
  )
}

function Stars() {
  const stars = useMemo(() => Array.from({ length: 50 }, () => ({ left: Math.random() * 100, top: Math.random() * 45, delay: Math.random() * 4, size: Math.random() < 0.2 ? 2 : 1 })), [])
  return (
    <>
      {stars.map((s, index) => (
        <span
          key={index}
          className="absolute animate-[twinkle_3s_ease-in-out_infinite] rounded-full bg-white"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        />
      ))}
    </>
  )
}

export function WeatherEffects() {
  const weather = useWeather()
  const { resolvedTheme } = useTheme()
  const dark = resolvedTheme === "dark"
  const kind: WeatherKind = weather?.kind ?? "partly"

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {dark && (kind === "clear" || kind === "partly") && <Stars />}
      {(kind === "partly" || kind === "cloudy" || kind === "drizzle" || kind === "rain" || kind === "storm" || kind === "snow") && (
        <div className="absolute inset-x-0 top-0 h-[45vh] opacity-60 dark:opacity-50">
          <Clouds dark={dark} dense={kind !== "partly"} />
        </div>
      )}
      {kind === "fog" && (
        <>
          <div className="absolute inset-x-[-20%] top-[20%] h-40 animate-[fogDrift_30s_ease-in-out_infinite] bg-[radial-gradient(ellipse_at_center,rgba(200,200,210,0.35),transparent_70%)]" />
          <div className="absolute inset-x-[-20%] top-[55%] h-48 animate-[fogDrift_40s_ease-in-out_infinite_reverse] bg-[radial-gradient(ellipse_at_center,rgba(200,200,210,0.3),transparent_70%)]" />
        </>
      )}
      {(kind === "drizzle" || kind === "rain" || kind === "storm") && <Rain heavy={kind !== "drizzle"} />}
      {kind === "snow" && <Snow />}
      {kind === "storm" && <div className="absolute inset-0 animate-[lightning_7s_linear_infinite] bg-white" />}
    </div>
  )
}
