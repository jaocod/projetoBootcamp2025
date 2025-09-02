"use client"

import { useState } from "react"
import {
  Calendar,
  MapPin,
  Clock,
  BookOpen,
  Award,
  Bell,
  Settings,
  LogOut,
  TrendingUp,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { GradientCard } from "@/components/ui/gradient-card"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { useAuth } from "@/hooks/use-auth"

export default function DashboardPage() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState("overview")

  const registeredEvents = [
    {
      id: 1,
      title: "Semana de Tecnologia 2024",
      date: "15-19 de Abril, 2024",
      time: "08:00 - 18:00",
      location: "Campus Principal",
      status: "confirmed",
      type: "public",
      category: "Tecnologia",
    },
    {
      id: 2,
      title: "Workshop de Capacitação Docente",
      date: "5 de Abril, 2024",
      time: "08:00 - 12:00",
      location: "Centro de Treinamento",
      status: "pending",
      type: "private",
      category: "Capacitação",
    },
    {
      id: 3,
      title: "Assembleia Geral dos Estudantes",
      date: "12 de Abril, 2024",
      time: "19:00 - 21:00",
      location: "Auditório Principal",
      status: "confirmed",
      type: "private",
      category: "Estudantil",
    },
  ]

  const completedEvents = [
    {
      id: 4,
      title: "Workshop de Empreendedorismo",
      date: "8 de Março, 2024",
      location: "Sala de Inovação",
      rating: 5,
      certificate: true,
      category: "Negócios",
    },
    {
      id: 5,
      title: "Palestra sobre IA",
      date: "15 de Fevereiro, 2024",
      location: "Auditório Central",
      rating: 4,
      certificate: true,
      category: "Tecnologia",
    },
  ]

  const notifications = [
    {
      id: 1,
      title: "Novo evento disponível",
      message: "Simpósio de Pesquisa Científica - Inscrições abertas",
      time: "2 horas atrás",
      type: "info",
    },
    {
      id: 2,
      title: "Lembrete de evento",
      message: "Workshop de Capacitação Docente amanhã às 08:00",
      time: "1 dia atrás",
      type: "reminder",
    },
    {
      id: 3,
      title: "Certificado disponível",
      message: "Seu certificado do Workshop de Empreendedorismo está pronto",
      time: "3 dias atrás",
      type: "success",
    },
  ]

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500"
      case "pending":
        return "bg-yellow-500"
      case "cancelled":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "Confirmado"
      case "pending":
        return "Pendente"
      case "cancelled":
        return "Cancelado"
      default:
        return "Desconhecido"
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b glass backdrop-blur-md">
          <div className="container mx-auto flex h-16 items-center justify-between container-padding">
            <div className="flex items-center space-x-4">
              <a href="/" className="flex items-center space-x-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent animate-pulse-glow"></div>
                <span className="text-xl font-bold text-gradient-primary">UNIMAR</span>
              </a>
              <span className="text-muted-foreground">Dashboard</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a
                href="/"
                className="text-sm font-medium hover:text-primary transition-colors focus-ring rounded-md px-2 py-1"
              >
                Início
              </a>
              <a
                href="/eventos"
                className="text-sm font-medium hover:text-primary transition-colors focus-ring rounded-md px-2 py-1"
              >
                Eventos
              </a>
              <a
                href="/sobre"
                className="text-sm font-medium hover:text-primary transition-colors focus-ring rounded-md px-2 py-1"
              >
                Sobre
              </a>
            </nav>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="w-4 h-4 mr-1" />
                Sair
              </Button>
            </div>
          </div>
        </header>

        <div className="container mx-auto container-padding section-spacing">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <Avatar className="h-16 w-16">
                <AvatarImage src="/placeholder.svg" alt={user?.name} />
                <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                  {user?.name ? getInitials(user.name) : "U"}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold text-balance">Bem-vindo, {user?.name}!</h1>
                <p className="text-muted-foreground">
                  {user?.course} • {user?.semester}º Semestre
                </p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <GradientCard className="card-hover">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      <AnimatedCounter end={registeredEvents.length} />
                    </div>
                    <div className="text-sm text-muted-foreground">Eventos Inscritos</div>
                  </div>
                </div>
              </GradientCard>

              <GradientCard className="card-hover" gradient="accent">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent">
                      <AnimatedCounter end={completedEvents.length} />
                    </div>
                    <div className="text-sm text-muted-foreground">Eventos Concluídos</div>
                  </div>
                </div>
              </GradientCard>

              <GradientCard className="card-hover" gradient="secondary">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-secondary">
                      <AnimatedCounter end={completedEvents.filter((e) => e.certificate).length} />
                    </div>
                    <div className="text-sm text-muted-foreground">Certificados</div>
                  </div>
                </div>
              </GradientCard>

              <GradientCard className="card-hover">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">
                      <AnimatedCounter
                        end={
                          Math.round(
                            (completedEvents.reduce((acc, e) => acc + e.rating, 0) / completedEvents.length) * 10,
                          ) / 10
                        }
                        suffix=""
                      />
                    </div>
                    <div className="text-sm text-muted-foreground">Avaliação Média</div>
                  </div>
                </div>
              </GradientCard>
            </div>
          </div>

          {/* Main Content */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Visão Geral</TabsTrigger>
              <TabsTrigger value="events">Meus Eventos</TabsTrigger>
              <TabsTrigger value="certificates">Certificados</TabsTrigger>
              <TabsTrigger value="notifications">Notificações</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Próximos Eventos */}
                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-primary" />
                      Próximos Eventos
                    </CardTitle>
                    <CardDescription>Eventos que você está inscrito</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {registeredEvents.slice(0, 3).map((event) => (
                      <div key={event.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(event.status)}`}></div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{event.title}</h4>
                          <p className="text-xs text-muted-foreground">
                            {event.date} • {event.location}
                          </p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {getStatusText(event.status)}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Progresso Acadêmico */}
                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      Progresso Acadêmico
                    </CardTitle>
                    <CardDescription>Seu desenvolvimento em eventos</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Eventos de Tecnologia</span>
                        <span>75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Eventos de Negócios</span>
                        <span>50%</span>
                      </div>
                      <Progress value={50} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Eventos Estudantis</span>
                        <span>90%</span>
                      </div>
                      <Progress value={90} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Notificações Recentes */}
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-primary" />
                    Notificações Recentes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {notifications.slice(0, 3).map((notification) => (
                      <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{notification.title}</h4>
                          <p className="text-xs text-muted-foreground mb-1">{notification.message}</p>
                          <p className="text-xs text-muted-foreground">{notification.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="events" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Eventos Inscritos */}
                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle>Eventos Inscritos</CardTitle>
                    <CardDescription>Eventos que você está participando</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {registeredEvents.map((event) => (
                      <div key={event.id} className="border rounded-lg p-4 space-y-2">
                        <div className="flex items-start justify-between">
                          <h4 className="font-medium">{event.title}</h4>
                          <Badge variant={event.type === "private" ? "outline" : "secondary"}>{event.category}</Badge>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {event.date}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {event.time}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {event.location}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <Badge className={getStatusColor(event.status)}>{getStatusText(event.status)}</Badge>
                          <Button variant="outline" size="sm">
                            Ver Detalhes
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Eventos Concluídos */}
                <Card className="card-hover">
                  <CardHeader>
                    <CardTitle>Eventos Concluídos</CardTitle>
                    <CardDescription>Histórico de participação</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {completedEvents.map((event) => (
                      <div key={event.id} className="border rounded-lg p-4 space-y-2">
                        <div className="flex items-start justify-between">
                          <h4 className="font-medium">{event.title}</h4>
                          <Badge variant="secondary">{event.category}</Badge>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            {event.date}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            {event.location}
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">Avaliação:</span>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <span
                                  key={i}
                                  className={`text-sm ${i < event.rating ? "text-yellow-500" : "text-gray-300"}`}
                                >
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                          {event.certificate && (
                            <Button variant="outline" size="sm">
                              <Award className="w-4 h-4 mr-1" />
                              Certificado
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="certificates" className="space-y-6">
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    Meus Certificados
                  </CardTitle>
                  <CardDescription>Certificados dos eventos concluídos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {completedEvents
                      .filter((e) => e.certificate)
                      .map((event) => (
                        <div key={event.id} className="border rounded-lg p-4 space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Award className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium">{event.title}</h4>
                              <p className="text-sm text-muted-foreground">{event.date}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" className="flex-1">
                              Baixar PDF
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                              Compartilhar
                            </Button>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="notifications" className="space-y-6">
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-primary" />
                    Todas as Notificações
                  </CardTitle>
                  <CardDescription>Histórico completo de notificações</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {notifications.map((notification) => (
                      <div key={notification.id} className="flex items-start gap-3 p-4 border rounded-lg">
                        <div
                          className={`w-3 h-3 rounded-full mt-2 ${
                            notification.type === "success"
                              ? "bg-green-500"
                              : notification.type === "reminder"
                                ? "bg-yellow-500"
                                : "bg-blue-500"
                          }`}
                        ></div>
                        <div className="flex-1">
                          <h4 className="font-medium">{notification.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                          <p className="text-xs text-muted-foreground">{notification.time}</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <XCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ProtectedRoute>
  )
}
