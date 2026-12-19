import { useEffect, useState } from "react"

export type WeatherKind = "clear" | "partly" | "cloudy" | "fog" | "drizzle" | "rain" | "snow" | "storm"

export type Weather = {
  kind: WeatherKind
  label: string
  temp: number
  tempC: number
  city: string
  isDay: boolean
}

export function kindFromCode(code: number): { kind: WeatherKind; label: string } {
  if (code === 0) return { kind: "clear", label: "Clear" }
  if (code === 1 || code === 2) return { kind: "partly", label: "Partly cloudy" }
  if (code === 3) return { kind: "cloudy", label: "Cloudy" }
  if (code === 45 || code === 48) return { kind: "fog", label: "Foggy" }
  if (code >= 51 && code <= 57) return { kind: "drizzle", label: "Drizzle" }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { kind: "rain", label: "Rain" }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { kind: "snow", label: "Snow" }
  if (code >= 95) return { kind: "storm", label: "Thunderstorm" }
  return { kind: "partly", label: "Mild" }
}

const listeners = new Set<(w: Weather | null) => void>()
let real: Weather | null = null
let current: Weather | null = null
let started = false

const LABELS: Record<WeatherKind, string> = { clear: "Clear", partly: "Partly cloudy", cloudy: "Cloudy", fog: "Foggy", drizzle: "Drizzle", rain: "Rain", snow: "Snow", storm: "Thunderstorm" }

async function ipCoords() {
  const geo = await fetch("https://get.geojs.io/v1/ip/geo.json").then((r) => r.json())
  const lat = Number(geo.latitude)
  const lon = Number(geo.longitude)
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) throw new Error("no coords")
  return { lat, lon, city: (geo.city as string) || "" }
}

function deviceCoords(): Promise<{ lat: number; lon: number }> {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) return reject(new Error("no geolocation"))
    navigator.geolocation.getCurrentPosition(
      (p) => resolve({ lat: p.coords.latitude, lon: p.coords.longitude }),
      reject,
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 10 * 60 * 1000 },
    )
  })
}

async function cityFor(lat: number, lon: number) {
  try {
    const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`).then((res) => res.json())
    return (r.city as string) || (r.locality as string) || (r.principalSubdivision as string) || ""
  } catch {
    return ""
  }
}

async function canUseDevice(ask: boolean) {
  if (ask) return true
  try {
    const status = await navigator.permissions?.query({ name: "geolocation" as PermissionName })
    return status?.state === "granted"
  } catch {
    return false
  }
}

async function load(ask = false) {
  try {
    let lat: number
    let lon: number
    let city = ""
    let usedDevice = false
    if (await canUseDevice(ask)) {
      try {
        const c = await deviceCoords()
        lat = c.lat
        lon = c.lon
        usedDevice = true
      } catch {
        const c = await ipCoords()
        lat = c.lat
        lon = c.lon
        city = c.city
      }
    } else {
      const c = await ipCoords()
      lat = c.lat
      lon = c.lon
      city = c.city
    }
    const [data, deviceCity] = await Promise.all([
      fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day`).then((r) => r.json()),
      usedDevice ? cityFor(lat, lon) : Promise.resolve(""),
    ])
    const { kind, label } = kindFromCode(Number(data.current.weather_code))
    real = { kind, label, temp: Math.round(Number(data.current.temperature_2m)), tempC: Number(data.current.temperature_2m), city: deviceCity || city || "your area", isDay: data.current.is_day === 1 }
    current = real
  } catch {
    if (!real) current = null
  }
  listeners.forEach((l) => l(current))
}

export function setWeatherOverride(kind: WeatherKind | null) {
  if (!real) return
  current = kind ? { ...real, kind, label: LABELS[kind] } : real
  listeners.forEach((l) => l(current))
}

export function refreshWeather() {
  return load(true)
}

export function useWeather() {
  const [w, setW] = useState<Weather | null>(current)
  useEffect(() => {
    listeners.add(setW)
    if (!started) {
      started = true
      void load()
      const id = window.setInterval(() => void load(), 15 * 60 * 1000)
      void id
    }
    return () => {
      listeners.delete(setW)
    }
  }, [])
  return w
}
