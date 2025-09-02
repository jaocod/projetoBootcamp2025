"use client"

import { Calendar, Users, MapPin, Clock, Star, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/hooks/use-auth"
import { cn } from "@/lib/utils"

interface Event {
  id: number
  title: string
  date: string
  time: string
  location: string
  description: string
  category: string
  attendees: number
  featured?: boolean
  type: "public" | "private"
  status: "upcoming" | "completed"
}

interface EventCardProps {
  event: Event
  onLoginRequest?: () => void
  onRegister?: (eventId: number) => void
}

export function EventCard({ event, onLoginRequest, onRegister }: EventCardProps) {
  const { isAuthenticated } = useAuth()
  const canAccess = event.type === "public" || isAuthenticated

  const handleRegisterClick = () => {
    if (event.type === "private" && !isAuthenticated) {
      onLoginRequest?.()
      return
    }
    onRegister?.(event.id)
  }

  return (
    <Card
      className={cn(
        "relative card-hover group",
        event.featured && "ring-2 ring-primary/50",
        event.type === "private" && "border-primary/20",
        !canAccess && "opacity-75",
      )}
    >
      {event.featured && (
        <Badge className="absolute -top-2 left-4 bg-gradient-to-r from-primary to-accent animate-pulse-glow">
          <Star className="w-3 h-3 mr-1" />
          Destaque
        </Badge>
      )}
      {event.type === "private" && (
        <Badge className="absolute -top-2 right-4 bg-gradient-to-r from-orange-500 to-orange-600">
          <Lock className="w-3 h-3 mr-1" />
          Privado
        </Badge>
      )}

      <CardHeader>
        <div className="flex items-start justify-between">
          <Badge
            variant={event.type === "private" ? "outline" : "secondary"}
            className={cn(
              "transition-colors",
              event.type === "private" && "border-primary/50 group-hover:border-primary",
            )}
          >
            {event.category}
          </Badge>
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="w-4 h-4 mr-1" />
            {canAccess ? event.attendees : "???"}
          </div>
        </div>
        <CardTitle className="text-xl text-balance group-hover:text-primary transition-colors">{event.title}</CardTitle>
        <CardDescription className="text-balance">
          {canAccess ? event.description : "Faça login para ver os detalhes deste evento privado."}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm">
            <Calendar className="w-4 h-4 mr-2 text-primary" />
            {canAccess ? event.date : "Data restrita"}
          </div>
          <div className="flex items-center text-sm">
            <Clock className="w-4 h-4 mr-2 text-primary" />
            {canAccess ? event.time : "Horário restrito"}
          </div>
          <div className="flex items-center text-sm">
            <MapPin className="w-4 h-4 mr-2 text-primary" />
            {canAccess ? event.location : "Local restrito"}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Badge
            variant={event.status === "upcoming" ? "default" : "secondary"}
            className={cn("transition-colors", event.status === "upcoming" && "bg-green-500 hover:bg-green-600")}
          >
            {event.status === "upcoming" ? "Em breve" : "Finalizado"}
          </Badge>

          <Button
            className={cn("flex-1 ml-2 button-glow", !canAccess && "opacity-75")}
            disabled={event.status === "completed"}
            onClick={handleRegisterClick}
            variant={!canAccess ? "outline" : "default"}
          >
            {!canAccess ? (
              <>
                <Lock className="w-4 h-4 mr-2" />
                Login Necessário
              </>
            ) : event.status === "completed" ? (
              "Finalizado"
            ) : (
              "Inscrever-se"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
