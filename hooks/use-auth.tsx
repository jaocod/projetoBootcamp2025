"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
  course: string
  semester: number
  role: "student" | "professor" | "admin"
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
  hasPermission: (permission: string) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const mockUsers: Record<string, { password: string; user: User }> = {
  "joao.silva@aluno.unimar.br": {
    password: "123456",
    user: {
      id: "1",
      name: "João Silva",
      email: "joao.silva@aluno.unimar.br",
      course: "Ciência da Computação",
      semester: 6,
      role: "student",
    },
  },
  "maria.santos@aluno.unimar.br": {
    password: "123456",
    user: {
      id: "2",
      name: "Maria Santos",
      email: "maria.santos@aluno.unimar.br",
      course: "Administração",
      semester: 4,
      role: "student",
    },
  },
  "prof.carlos@unimar.br": {
    password: "123456",
    user: {
      id: "3",
      name: "Prof. Carlos Silva",
      email: "prof.carlos@unimar.br",
      course: "Coordenação",
      semester: 0,
      role: "professor",
    },
  },
  "admin@unimar.br": {
    password: "123456",
    user: {
      id: "4",
      name: "Administrador",
      email: "admin@unimar.br",
      course: "Administração",
      semester: 0,
      role: "admin",
    },
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("unimar-user")
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser)
        if (parsedUser && parsedUser.id && parsedUser.email) {
          setUser(parsedUser)
        } else {
          localStorage.removeItem("unimar-user")
        }
      } catch (error) {
        localStorage.removeItem("unimar-user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const userData = mockUsers[email]
    if (userData && userData.password === password) {
      setUser(userData.user)
      localStorage.setItem("unimar-user", JSON.stringify(userData.user))
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("unimar-user")
  }

  const hasPermission = (permission: string): boolean => {
    if (!user) return false

    const permissions: Record<string, string[]> = {
      student: ["view_private_events", "register_events"],
      professor: ["view_private_events", "register_events", "create_events", "manage_own_events"],
      admin: ["view_private_events", "register_events", "create_events", "manage_all_events", "manage_users"],
    }

    return permissions[user.role]?.includes(permission) || false
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        isLoading,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
