"use client"

import { useState } from "react"
import { Calendar, Search, LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LoginForm } from "@/components/auth/login-form"
import { EventCard } from "@/components/events/event-card"
import { useAuth } from "@/hooks/use-auth"

export default function EventosPage() {
  const { user, isAuthenticated, login } = useAuth()
  const [showLoginForm, setShowLoginForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  const allEvents = [
    // Public Events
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
    {
      id: 4,
      title: "Workshop de Empreendedorismo",
      date: "8 de Março, 2024",
      time: "14:00 - 18:00",
      location: "Sala de Inovação",
      description: "Aprenda as bases do empreendedorismo com especialistas do mercado.",
      category: "Negócios",
      attendees: 85,
      featured: false,
      type: "public" as const,
      status: "completed" as const,
    },
    // Private Events
    {
      id: 5,
      title: "Reunião do Conselho Universitário",
      date: "28 de Março, 2024",
      time: "14:00 - 16:00",
      location: "Sala de Reuniões - Reitoria",
      description: "Reunião mensal para discussão de assuntos administrativos e acadêmicos.",
      category: "Administrativo",
      attendees: 25,
      featured: false,
      type: "private" as const,
      status: "completed" as const,
    },
    {
      id: 6,
      title: "Workshop de Capacitação Docente",
      date: "5 de Abril, 2024",
      time: "08:00 - 12:00",
      location: "Centro de Treinamento",
      description: "Capacitação em novas metodologias de ensino para o corpo docente.",
      category: "Capacitação",
      attendees: 45,
      featured: false,
      type: "private" as const,
      status: "upcoming" as const,
    },
    {
      id: 7,
      title: "Assembleia Geral dos Estudantes",
      date: "12 de Abril, 2024",
      time: "19:00 - 21:00",
      location: "Auditório Principal",
      description: "Discussão sobre melhorias na infraestrutura e serviços oferecidos aos alunos.",
      category: "Estudantil",
      attendees: 150,
      featured: false,
      type: "private" as const,
      status: "upcoming" as const,
    },
    {
      id: 8,
      title: "Treinamento de Segurança",
      date: "20 de Abril, 2024",
      time: "09:00 - 11:00",
      location: "Auditório B",
      description: "Treinamento obrigatório sobre procedimentos de segurança no campus.",
      category: "Segurança",
      attendees: 200,
      featured: false,
      type: "private" as const,
      status: "upcoming" as const,
    },
  ]

  const filteredEvents = allEvents.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || event.category === categoryFilter
    const matchesType = typeFilter === "all" || event.type === typeFilter

    return matchesSearch && matchesCategory && matchesType
  })

  const categories = [...new Set(allEvents.map((event) => event.category))]

  const handleRegister = (eventId: number) => {
    const event = allEvents.find((e) => e.id === eventId)
    if (event) {
      alert(`Inscrição realizada com sucesso no evento: ${event.title}`)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-4">
            <a href="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-primary"></div>
              <span className="text-xl font-bold text-primary">UNIMAR</span>
            </a>
            <span className="text-muted-foreground">Eventos</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Início
            </a>
            <a href="/sobre" className="text-sm font-medium hover:text-primary transition-colors">
              Sobre
            </a>
            <a href="/contato" className="text-sm font-medium hover:text-primary transition-colors">
              Contato
            </a>
          </nav>
          <div className="flex items-center gap-2">
            {!isAuthenticated && (
              <Button variant="outline" size="sm" onClick={() => setShowLoginForm(true)}>
                <LogIn className="w-4 h-4 mr-1" />
                Login Aluno
              </Button>
            )}
            {isAuthenticated && <span className="text-sm text-muted-foreground">Olá, {user?.name}</span>}
          </div>
        </div>
      </header>

      {/* Login Form Modal */}
      {showLoginForm && <LoginForm onLogin={login} onClose={() => setShowLoginForm(false)} />}

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Todos os <span className="text-primary">Eventos</span>
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Descubra e participe dos eventos que vão enriquecer sua experiência acadêmica e profissional.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Buscar eventos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex gap-2">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Categoria" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="public">Públicos</SelectItem>
                  <SelectItem value="private">Privados</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onLoginRequest={() => setShowLoginForm(true)}
                onRegister={handleRegister}
              />
            ))}
          </div>

          {filteredEvents.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Nenhum evento encontrado</h3>
              <p className="text-muted-foreground">
                Tente ajustar os filtros ou termos de busca para encontrar eventos.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-4">
        <div className="container mx-auto">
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
              <h4 className="font-semibold mb-4">Navegação</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>
                  <a href="/" className="hover:text-primary-foreground transition-colors">
                    Início
                  </a>
                </li>
                <li>
                  <a href="/eventos" className="hover:text-primary-foreground transition-colors">
                    Eventos
                  </a>
                </li>
                <li>
                  <a href="/sobre" className="hover:text-primary-foreground transition-colors">
                    Sobre
                  </a>
                </li>
                <li>
                  <a href="/contato" className="hover:text-primary-foreground transition-colors">
                    Contato
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Tipos de Evento</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>Eventos Públicos</li>
                <li>Eventos Privados</li>
                <li>Congressos</li>
                <li>Workshops</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-primary-foreground/80">
                <p>(14) 2105-4000</p>
                <p>eventos@unimar.br</p>
                <p>Seg-Sex: 8h às 18h</p>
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
