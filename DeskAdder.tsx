import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import { AnimatePresence, motion, useMotionValue } from "framer-motion"
import { GripHorizontal, Plus, StickyNote, Star, Smile, X } from "lucide-react"
import Avatar from "@winkfold/avatars"

type Kind = "note" | "star" | "buddy"
type Item = { id: number; kind: Kind; text: string; x: number; y: number; rot: number; color: string; seed: string }

const NOTE_COLORS = ["#fff3a8", "#ffd6e0", "#cdeefd", "#d8f5d0"]
const KEY = "alx-desk-items"

function DeskItem({ item, board, onMove, children }: { item: Item; board: RefObject<HTMLDivElement>; onMove: (id: number, x: number, y: number) => void; children: ReactNode }) {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  return (
    <motion.div
      drag
      dragConstraints={board}
      dragElastic={0.1}
      dragMomentum={false}
      whileDrag={{ scale: 1.06, zIndex: 45 }}
      onDragEnd={() => {
        onMove(item.id, Math.round(item.x + mx.get()), Math.round(item.y + my.get()))
        mx.set(0)
        my.set(0)
      }}
      initial={{ opacity: 0, scale: 0, rotate: item.rot - 20 }}
      animate={{ opacity: 1, scale: 1, rotate: item.rot }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 16 }}
      style={{ left: item.x, top: item.y, x: mx, y: my }}
      className="group absolute z-[35] cursor-grab touch-none active:cursor-grabbing"
    >
      {children}
    </motion.div>
  )
}

export function DeskAdder({ board }: { board: RefObject<HTMLDivElement> }) {
  const [menu, setMenu] = useState(false)
  const [items, setItems] = useState<Item[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]") as Item[]
    } catch {
      return []
    }
  })
  const dragged = useRef(false)
  const nextId = useRef(Date.now())

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  const add = (kind: Kind) => {
    const w = board.current?.clientWidth ?? 360
    const id = nextId.current++
    setItems((list) => [
      ...list,
      {
        id,
        kind,
        text: kind === "note" ? "Write something…" : "",
        x: Math.round(w * 0.2 + Math.random() * w * 0.4),
        y: Math.round(90 + Math.random() * 240),
        rot: Math.round(Math.random() * 14 - 7),
        color: NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)],
        seed: `desk-${id}`,
      },
    ])
    setMenu(false)
  }

  const remove = (id: number) => setItems((list) => list.filter((i) => i.id !== id))
  const update = (id: number, text: string) => setItems((list) => list.map((i) => (i.id === id ? { ...i, text } : i)))
  const move = (id: number, x: number, y: number) => setItems((list) => list.map((i) => (i.id === id ? { ...i, x, y } : i)))

  return (
    <>
      {items.map((item, index) => (
        <DeskItem key={item.id} item={item} board={board} onMove={move}>
          {item.kind === "note" && (
            <div data-index={index} style={{ backgroundColor: item.color }} className="w-[132px] rounded-[4px] px-3 pt-1 pb-3 shadow-[0_12px_24px_-10px_rgba(0,0,0,0.3)]">
              <span className="mb-1 flex h-5 items-center justify-center text-[#6b5a00]/60" title="Drag to move" aria-hidden="true">
                <GripHorizontal className="h-4 w-4" />
              </span>
              <label htmlFor={`note-${item.id}`} className="sr-only">Sticky note</label>
              <textarea
                id={`note-${item.id}`}
                value={item.text}
                onChange={(e) => update(item.id, e.target.value)}
                onFocus={(e) => { if (item.text === "Write something…") e.currentTarget.select() }}
                onPointerDown={(e) => e.stopPropagation()}
                rows={3}
                maxLength={80}
                className="w-full resize-none bg-transparent text-[13px] leading-[18px] text-[#3d3400] outline-none"
              />
            </div>
          )}
          {item.kind === "star" && (
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#f5c84c] text-[#5a4410] shadow-[0_10px_20px_-6px_rgba(245,200,76,0.7)]">
              <Star className="h-6 w-6" fill="currentColor" />
            </span>
          )}
          {item.kind === "buddy" && (
            <span className="block drop-shadow-[0_8px_12px_rgba(0,0,0,0.2)]">
              <Avatar name={item.seed} variant="all" shape="circle" size={52} motion="always" interactive aria-hidden="true" />
            </span>
          )}
          <button
            type="button"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => remove(item.id)}
            aria-label="Remove item"
            className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-foreground text-background opacity-90 shadow transition-transform active:scale-90 lg:opacity-0 lg:group-hover:opacity-100"
          >
            <X className="h-3 w-3" />
          </button>
        </DeskItem>
      ))}

      <motion.div
        drag
        dragConstraints={board}
        dragMomentum={false}
        onDragStart={() => { dragged.current = true }}
        onDragEnd={() => { window.setTimeout(() => { dragged.current = false }, 60) }}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.55 }}
        className="absolute top-[168px] left-[50%] z-40"
      >
        <AnimatePresence>
          {menu && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 26 }}
              className="absolute bottom-[60px] left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-foreground p-1.5 shadow-[0_16px_30px_-10px_rgba(0,0,0,0.45)]"
            >
              <button type="button" onClick={() => add("note")} className="flex h-9 items-center gap-1.5 rounded-full bg-background/10 px-3 text-[12px] font-medium whitespace-nowrap text-background active:scale-95">
                <StickyNote className="h-3.5 w-3.5 text-[#f5c84c]" /> Note
              </button>
              <button type="button" onClick={() => add("buddy")} className="flex h-9 items-center gap-1.5 rounded-full bg-background/10 px-3 text-[12px] font-medium whitespace-nowrap text-background active:scale-95">
                <Smile className="h-3.5 w-3.5 text-accent" /> Buddy
              </button>
              <button type="button" onClick={() => add("star")} className="flex h-9 items-center gap-1.5 rounded-full bg-background/10 px-3 text-[12px] font-medium whitespace-nowrap text-background active:scale-95">
                <Star className="h-3.5 w-3.5 text-[#f5c84c]" /> Star
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          aria-label={menu ? "Close add menu" : "Add something to the desk"}
          aria-expanded={menu}
          onClick={() => { if (!dragged.current) setMenu((m) => !m) }}
          className="relative grid h-12 w-12 cursor-pointer place-items-center rounded-full bg-[#3fbf6f] text-white shadow-[0_10px_20px_-6px_rgba(63,191,111,0.6)] transition-transform active:scale-90"
        >
          {!menu && <span className="absolute inset-0 animate-ping rounded-full bg-[#3fbf6f] opacity-30" aria-hidden="true" />}
          <Plus className="relative h-6 w-6 transition-transform duration-300" strokeWidth={2.5} style={{ transform: menu ? "rotate(45deg)" : "rotate(0deg)" }} aria-hidden="true" />
        </button>
      </motion.div>
    </>
  )
}
