"use client"

import * as React from "react"
import { motion, useInView } from "motion/react"

import { cn } from "@/lib/utils"

interface BlurRevealProps {
  className?: string
  children: React.ReactNode
  delay?: number
  duration?: number
  immediate?: boolean
}

export function BlurReveal({
  className,
  children,
  delay = 0,
  duration = 1,
  immediate = false,
}: BlurRevealProps) {
  const spanRef = React.useRef<HTMLSpanElement | null>(null)
  const isInView: boolean = useInView(spanRef, { once: true, amount: 0 })
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    if (!immediate) return

    const frame = requestAnimationFrame(() => setReady(true))
    return () => cancelAnimationFrame(frame)
  }, [immediate])

  const shouldAnimate = immediate ? ready : isInView

  return (
    <motion.span
      ref={spanRef}
      initial={{ opacity: 0, filter: "blur(10px)", y: "20%" }}
      animate={
        shouldAnimate ? { opacity: 1, filter: "blur(0px)", y: "0%" } : {}
      }
      transition={{ duration: duration, delay: delay }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.span>
  )
}
