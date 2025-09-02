"use client"

import { useState } from "react"
import { Calendar, Users, ArrowRight, CheckCircle, LogIn, LogOut, User, Sparkles, LayoutDashboard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LoginForm } from "@/components/auth/login-form"
import { EventCard } from "@/components/events/event-card"
import { GradientCard } from "@/components/ui/gradient-card"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { SectionHeader } from "@/components/ui/section-header"
import { FloatingBackground } from "@/components/ui/floating-elements"
import { useAuth } from "@/hooks/use-auth"

export default function HomePage() {
  const { user, isAuthenticated, login, logout } = useAuth()
  const [showLoginForm, setShowLoginForm] = useState(false)

  const publicEvents = [
    {
      id: 1,
      title: "Semana de Tecnologia 2024",
      date: "15-19 de Abril, 2024",
      time: "08:00 - 18:00",
      location: "Campus Principal - Unimar",
      description: "Uma semana dedicada às últimas inovações em tecnologia com palestras, workshops e networking.",
      category: "Tecnologia",
      attendees: 250,
      featured: true,
      type: "public" as const,
      status: "upcoming" as const,
    },
    {
      id: 2,
      title: "Feira de Profissões",
      date: "22 de Maio, 2024",
      time: "14:00 - 20:00",
      location: "Centro de Convenções",
      description: "Conheça as diversas carreiras oferecidas pela Unimar e interaja com profissionais da área.",
      category: "Carreira",
      attendees: 180,
      featured: false,
      type: "public" as const,
      status: "upcoming" as const,
    },
    {
      id: 3,
      title: "Simpósio de Pesquisa Científica",
      date: "10 de Junho, 2024",
      time: "09:00 - 17:00",
      location: "Auditório Central",
      description: "Apresentação dos melhores trabalhos de pesquisa desenvolvidos por alunos e professores.",
      category: "Pesquisa",
      attendees: 120,
      featured: true,
      type: "public" as const,
      status: "upcoming" as const,
    },
  ]

  const privateEvents = [
    {
      id: 4,
      title: "Reunião do Conselho Universitário",
      date: "28 de Março, 2024",
      time: "14:00 - 16:00",
      location: "Sala de Reuniões - Reitoria",
      description: "Reunião mensal para discussão de assuntos administrativos e acadêmicos.",
      category: "Administrativo",
      attendees: 25,
      type: "private" as const,
      status: "completed" as const,
    },
    {
      id: 5,
      title: "Workshop de Capacitação Docente",
      date: "5 de Abril, 2024",
      time: "08:00 - 12:00",
      location: "Centro de Treinamento",
      description: "Capacitação em novas metodologias de ensino para o corpo docente.",
      category: "Capacitação",
      attendees: 45,
      type: "private" as const,
      status: "upcoming" as const,
    },
    {
      id: 6,
      title: "Assembleia Geral dos Estudantes",
      date: "12 de Abril, 2024",
      time: "19:00 - 21:00",
      location: "Auditório Principal",
      description: "Discussão sobre melhorias na infraestrutura e serviços oferecidos aos alunos.",
      category: "Estudantil",
      attendees: 150,
      type: "private" as const,
      status: "upcoming" as const,
    },
  ]

  const handleRegister = (eventId: number) => {
    const allEvents = [...publicEvents, ...privateEvents]
    const event = allEvents.find((e) => e.id === eventId)
    if (event) {
      alert(`Inscrição realizada com sucesso no evento: ${event.title}`)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b glass backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between container-padding">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent animate-pulse-glow"></div>
              <span className="text-xl font-bold text-gradient-primary">UNIMAR</span>
            </div>
            <span className="text-muted-foreground">Eventos</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#eventos-publicos"
              className="text-sm font-medium hover:text-primary transition-colors focus-ring rounded-md px-2 py-1"
            >
              Eventos Públicos
            </a>
            <a
              href="#eventos-privados"
              className="text-sm font-medium hover:text-primary transition-colors focus-ring rounded-md px-2 py-1"
            >
              Eventos Privados
            </a>
            <a
              href="/sobre"
              className="text-sm font-medium hover:text-primary transition-colors focus-ring rounded-md px-2 py-1"
            >
              Sobre
            </a>
            <a
              href="/contato"
              className="text-sm font-medium hover:text-primary transition-colors focus-ring rounded-md px-2 py-1"
            >
              Contato
            </a>
          </nav>
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 text-sm">
                  <User className="w-4 h-4" />
                  <span>{user?.name}</span>
                </div>
                <Button variant="outline" size="sm" asChild className="button-glow bg-transparent">
                  <a href="/dashboard">
                    <LayoutDashboard className="w-4 h-4 mr-1" />
                    Dashboard
                  </a>
                </Button>
                <Button variant="outline" size="sm" onClick={logout} className="button-glow bg-transparent">
                  <LogOut className="w-4 h-4 mr-1" />
                  Sair
                </Button>
              </div>
            ) : (
              <Button variant="outline" size="sm" onClick={() => setShowLoginForm(true)} className="button-glow">
                <LogIn className="w-4 h-4 mr-1" />
                Login Aluno
              </Button>
            )}
            <Button className="button-glow">
              <Sparkles className="w-4 h-4 mr-1" />
              Criar Evento
            </Button>
          </div>
        </div>
      </header>

      {/* Login Form Modal */}
      {showLoginForm && <LoginForm onLogin={login} onClose={() => setShowLoginForm(false)} />}

      {/* Hero Section */}
      <section className="relative section-spacing overflow-hidden">
        <FloatingBackground />
        <div className="container mx-auto text-center container-padding">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
              Organize e Participe dos
              <span className="text-gradient-primary"> Melhores Eventos</span> da Unimar
            </h1>
            <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
              Plataforma completa para gerenciamento de eventos acadêmicos, científicos e administrativos da
              Universidade de Marília.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 button-glow card-hover">
                Explorar Eventos
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent button-glow card-hover">
                Criar Evento
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-spacing bg-gradient-to-br from-muted/30 to-muted/50">
        <div className="container mx-auto container-padding">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <GradientCard className="card-hover">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={500} suffix="+" />
              </div>
              <div className="text-muted-foreground">Eventos Realizados</div>
            </GradientCard>
            <GradientCard className="card-hover" gradient="accent">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={15} suffix="K+" />
              </div>
              <div className="text-muted-foreground">Participantes</div>
            </GradientCard>
            <GradientCard className="card-hover" gradient="secondary">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={50} suffix="+" />
              </div>
              <div className="text-muted-foreground">Organizadores</div>
            </GradientCard>
            <GradientCard className="card-hover">
              <div className="text-3xl font-bold text-primary mb-2">
                <AnimatedCounter end={98} suffix="%" />
              </div>
              <div className="text-muted-foreground">Satisfação</div>
            </GradientCard>
          </div>
        </div>
      </section>

      {/* Public Events Section */}
      <section id="eventos-publicos" className="section-spacing">
        <div className="container mx-auto container-padding">
          <SectionHeader
            subtitle="Aberto a Todos"
            title="Eventos Públicos"
            description="Participe dos eventos abertos à comunidade acadêmica e externa"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {publicEvents.map((event, index) => (
              <div key={event.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <EventCard event={event} onLoginRequest={() => setShowLoginForm(true)} onRegister={handleRegister} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Private Events Section */}
      <section id="eventos-privados" className="section-spacing bg-gradient-to-br from-muted/30 to-muted/50">
        <div className="container mx-auto container-padding">
          <SectionHeader
            subtitle="Exclusivo para Comunidade"
            title="Eventos Privados"
            description="Eventos exclusivos para membros da comunidade universitária"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {privateEvents.map((event, index) => (
              <div key={event.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <EventCard event={event} onLoginRequest={() => setShowLoginForm(true)} onRegister={handleRegister} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-spacing">
        <div className="container mx-auto container-padding">
          <SectionHeader
            subtitle="Nossa Plataforma"
            title="Por que escolher nossa plataforma?"
            description="Recursos completos para organização e participação em eventos universitários"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GradientCard className="text-center card-hover">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Gestão Completa</h3>
              <p className="text-muted-foreground">
                Organize eventos do início ao fim com ferramentas intuitivas e profissionais.
              </p>
            </GradientCard>
            <GradientCard className="text-center card-hover" gradient="accent">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Comunidade Ativa</h3>
              <p className="text-muted-foreground">
                Conecte-se com outros membros da comunidade universitária e amplie sua rede.
              </p>
            </GradientCard>
            <GradientCard className="text-center card-hover" gradient="secondary">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fácil de Usar</h3>
              <p className="text-muted-foreground">
                Interface simples e intuitiva que facilita tanto a criação quanto a participação em eventos.
              </p>
            </GradientCard>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-primary to-primary/90 text-primary-foreground section-spacing">
        <div className="container mx-auto container-padding">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 rounded-full bg-primary-foreground"></div>
                <span className="text-xl font-bold">UNIMAR</span>
              </div>
              <p className="text-primary-foreground/80">
                Universidade de Marília - Organizando eventos que transformam a experiência acadêmica.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Eventos</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors focus-ring rounded px-1">
                    Públicos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors focus-ring rounded px-1">
                    Privados
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors focus-ring rounded px-1">
                    Criar Evento
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors focus-ring rounded px-1">
                    Calendário
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors focus-ring rounded px-1">
                    Central de Ajuda
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors focus-ring rounded px-1">
                    Contato
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors focus-ring rounded px-1">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition-colors focus-ring rounded px-1">
                    Termos de Uso
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-primary-foreground/80">
                <p>Av. Hygino Muzzi Filho, 1001</p>
                <p>Marília - SP, 17525-902</p>
                <p>eventos@unimar.br</p>
                <p>(14) 2105-4000</p>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/80">
            <p>&copy; 2024 Universidade de Marília. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
