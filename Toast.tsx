import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Check } from "lucide-react"

export function showToast(message: string) {
  window.dispatchEvent(new CustomEvent("app-toast", { detail: message }))
}

export function Toast() {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null)

  useEffect(() => {
    let t = 0
    const on = (e: Event) => {
      const message = (e as CustomEvent<string>).detail
      setToast({ id: Date.now(), message })
      window.clearTimeout(t)
      t = window.setTimeout(() => setToast(null), 2000)
    }
    window.addEventListener("app-toast", on)
    return () => {
      window.removeEventListener("app-toast", on)
      window.clearTimeout(t)
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-28 z-[200] flex justify-center px-6 lg:bottom-10">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
          >
            <p className="flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[14px] font-medium text-background shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)]">
              <Check className="h-4 w-4 text-accent" />
              {toast.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
