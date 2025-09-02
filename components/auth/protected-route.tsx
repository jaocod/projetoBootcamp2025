"use client"

import type { ReactNode } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Lock, LogIn } from "lucide-react"

interface ProtectedRouteProps {
  children: ReactNode
  fallback?: ReactNode
  requireAuth?: boolean
  onLoginRequest?: () => void
}

export function ProtectedRoute({ children, fallback, requireAuth = true, onLoginRequest }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (requireAuth && !isAuthenticated) {
    if (fallback) {
      return <>{fallback}</>
    }

    return (
      <Alert className="max-w-2xl mx-auto">
        <Lock className="h-4 w-4" />
        <AlertDescription className="text-center">
          <div className="mb-4">
            <strong>Acesso Restrito</strong>
            <br />
            Este conteúdo é exclusivo para alunos da Unimar. Faça login para continuar.
          </div>
          {onLoginRequest && (
            <Button onClick={onLoginRequest} className="w-full sm:w-auto">
              <LogIn className="w-4 h-4 mr-2" />
              Fazer Login
            </Button>
          )}
        </AlertDescription>
      </Alert>
    )
  }

  return <>{children}</>
}
