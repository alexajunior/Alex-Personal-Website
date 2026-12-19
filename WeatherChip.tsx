import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Sun, Moon, CloudSun, CloudMoon, Cloud, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning, RotateCw } from "lucide-react"
import { useWeather, setWeatherOverride, refreshWeather, type WeatherKind } from "../lib/useWeather"

const ORDER: WeatherKind[] = ["clear", "partly", "cloudy", "fog", "drizzle", "rain", "snow", "storm"]

function WeatherIcon({ kind, isDay }: { kind: WeatherKind; isDay: boolean }) {
  const c = "h-4 w-4"
  if (kind === "clear") return isDay ? <Sun className={`${c} text-[#f2a31d]`} /> : <Moon className={`${c} text-[#f5c84c]`} fill="currentColor" />
  if (kind === "partly") return isDay ? <CloudSun className={`${c} text-[#f2a31d]`} /> : <CloudMoon className={`${c} text-[#c9cfe6]`} />
  if (kind === "cloudy") return <Cloud className={`${c} text-muted-foreground`} />
  if (kind === "fog") return <CloudFog className={`${c} text-muted-foreground`} />
  if (kind === "drizzle") return <CloudDrizzle className={`${c} text-[#5b9cfa]`} />
  if (kind === "rain") return <CloudRain className={`${c} text-[#5b9cfa]`} />
  if (kind === "snow") return <CloudSnow className={`${c} text-[#8fc4ff]`} />
  return <CloudLightning className={`${c} text-[#f5c84c]`} />
}

export function WeatherChip() {
  const weather = useWeather()
  const [preview, setPreview] = useState<number | null>(null)
  const [baseIndex, setBaseIndex] = useState(0)
  const [loading, setLoading] = useState(false)
  const [unit, setUnit] = useState<"C" | "F">(() => {
    try {
      return localStorage.getItem("alx-temp-unit") === "F" ? "F" : "C"
    } catch {
      return "C"
    }
  })

  if (!weather) return null

  const pickUnit = (u: "C" | "F") => {
    setUnit(u)
    try {
      localStorage.setItem("alx-temp-unit", u)
    } catch {
      /* ignore */
    }
  }
  const shown = unit === "F" ? Math.round((weather.tempC * 9) / 5 + 32) : Math.round(weather.tempC)

  const refresh = async () => {
    if (loading) return
    setLoading(true)
    setPreview(null)
    setWeatherOverride(null)
    await refreshWeather()
    setLoading(false)
  }

  const cycle = () => {
    const step = (preview ?? 0) + 1
    if (step >= ORDER.length) {
      setPreview(null)
      setWeatherOverride(null)
      return
    }
    setPreview(step)
    const base = preview === null ? ORDER.indexOf(weather.kind) : baseIndex
    if (preview === null) setBaseIndex(base)
    setWeatherOverride(ORDER[(base + step) % ORDER.length])
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
    <button
      type="button"
      onClick={cycle}
      aria-label={`Weather in ${weather.city}: ${weather.label}, ${shown} degrees ${unit === "F" ? "Fahrenheit" : "Celsius"}. Tap to try other weather effects.`}
      className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-background/70 px-3.5 text-[13px] text-foreground backdrop-blur transition-transform active:scale-95"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={weather.kind} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="grid place-items-center">
          <WeatherIcon kind={weather.kind} isDay={weather.isDay} />
        </motion.span>
      </AnimatePresence>
      <span className="font-medium">{shown}°{unit}</span>
      <span className="text-muted-foreground">{weather.label} · {weather.city}</span>
    </button>
    <button
      type="button"
      onClick={() => pickUnit(unit === "C" ? "F" : "C")}
      aria-label={`Showing ${unit === "C" ? "Celsius" : "Fahrenheit"}. Switch to ${unit === "C" ? "Fahrenheit" : "Celsius"}`}
      className="relative h-9 w-[52px] overflow-hidden rounded-full border border-border bg-background/70 text-[12px] font-medium text-foreground backdrop-blur transition-transform active:scale-90"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={unit} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: 0.18 }} className="absolute inset-0 grid place-items-center">
          <span>°{unit}</span>
        </motion.span>
      </AnimatePresence>
    </button>
    <button
      type="button"
      onClick={refresh}
      aria-label="Refresh weather for my location"
      aria-busy={loading}
      className="group grid h-9 w-9 place-items-center rounded-full border border-border bg-background/70 text-muted-foreground backdrop-blur transition-transform hover:text-foreground active:scale-90"
    >
      <RotateCw className="h-3.5 w-3.5 group-aria-busy:animate-spin" />
    </button>
    </div>
  )
}
