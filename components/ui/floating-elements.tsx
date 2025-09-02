import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface FloatingElementProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function FloatingElement({ children, className, delay = 0 }: FloatingElementProps) {
  return (
    <div
      className={cn("animate-float opacity-20 absolute pointer-events-none", className)}
      style={{
        animationDelay: `${delay}s`,
        animationDuration: "6s",
        animationIterationCount: "infinite",
      }}
    >
      {children}
    </div>
  )
}

export function FloatingBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <FloatingElement className="top-20 left-10" delay={0}>
        <div className="w-4 h-4 bg-primary/10 rounded-full" />
      </FloatingElement>
      <FloatingElement className="top-40 right-20" delay={1}>
        <div className="w-6 h-6 bg-accent/10 rounded-full" />
      </FloatingElement>
      <FloatingElement className="top-60 left-1/4" delay={2}>
        <div className="w-3 h-3 bg-primary/10 rounded-full" />
      </FloatingElement>
      <FloatingElement className="bottom-40 right-1/3" delay={3}>
        <div className="w-5 h-5 bg-accent/10 rounded-full" />
      </FloatingElement>
      <FloatingElement className="bottom-20 left-1/2" delay={4}>
        <div className="w-4 h-4 bg-primary/10 rounded-full" />
      </FloatingElement>
    </div>
  )
}
