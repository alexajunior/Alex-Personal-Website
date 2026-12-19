import { useEffect, useState } from "react"

const IDS = ["work", "about", "events", "conferences", "writing", "contact"]

export function useActiveSection() {
  const [active, setActive] = useState("work")
  useEffect(() => {
    const onScroll = () => {
      const y = window.innerHeight * 0.4
      let current = "work"
      for (const id of IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= y) current = id
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "contact"
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return [active, setActive] as const
}
