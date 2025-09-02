import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: string
  children?: ReactNode
  className?: string
  centered?: boolean
}

export function SectionHeader({
  title,
  subtitle,
  description,
  children,
  className,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      {subtitle && <p className="text-sm font-medium text-primary mb-2 tracking-wide uppercase">{subtitle}</p>}
      <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">{title}</h2>
      {description && <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">{description}</p>}
      {children}
    </div>
  )
}
