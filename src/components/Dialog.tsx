import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { m, useReducedMotion } from 'framer-motion'

type Props = { title: string; children: ReactNode; onClose: () => void; className?: string; headerExtra?: ReactNode }

export function Dialog({ title, children, onClose, className = '', headerExtra }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const previousFocus = document.activeElement as HTMLElement | null
    dialog.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previousOverflow
      previousFocus?.focus({ preventScroll: true })
    }
  }, [])

  return <dialog ref={ref} className={'dialog ' + className} aria-label={title} onCancel={(event) => {
    event.preventDefault()
    onClose()
  }} onClick={(event) => {
    if (event.target === event.currentTarget) onClose()
  }}>
    <m.div className="dialog-panel" initial={reduced ? false : { opacity: 0, x: className.includes('drawer') ? 30 : 0, y: className.includes('drawer') ? 0 : 10 }} animate={{opacity: 1, x: 0, y: 0}} transition={{ duration: .24 }}>
      <div className="dialog-header"><h2>{title}</h2>{headerExtra}<button className="icon-button dialog-close" type="button" onClick={onClose} aria-label="Close dialog"><X size={23}/></button></div>
      {children}
    </m.div>
  </dialog>
}
