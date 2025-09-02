import type { ReactNode } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface GradientCardProps {
  children?: ReactNode
  title?: string
  description?: string
  className?: string
  gradient?: "primary" | "secondary" | "accent"
}

export function GradientCard({ children, title, description, className, gradient = "primary" }: GradientCardProps) {
  const gradientClasses = {
    primary: "bg-gradient-to-br from-primary/5 via-primary/10 to-accent/5 border-primary/20",
    secondary: "bg-gradient-to-br from-secondary/5 via-muted/10 to-secondary/5 border-secondary/20",
    accent: "bg-gradient-to-br from-accent/5 via-accent/10 to-primary/5 border-accent/20",
  }

  return (
    <Card
      className={cn(
        "relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/10",
        gradientClasses[gradient],
        className,
      )}
    >
      {title && (
        <CardHeader>
          <CardTitle className="text-balance">{title}</CardTitle>
          {description && <CardDescription className="text-balance">{description}</CardDescription>}
        </CardHeader>
      )}
      {children && <CardContent>{children}</CardContent>}
    </Card>
  )
}
