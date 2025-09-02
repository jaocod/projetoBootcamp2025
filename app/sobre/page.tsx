import { GraduationCap, Users, Calendar, Award, MapPin, Phone, Mail } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function SobrePage() {
  const stats = [
    { icon: Calendar, label: "Anos de Experiência", value: "25+" },
    { icon: Users, label: "Eventos Organizados", value: "500+" },
    { icon: GraduationCap, label: "Participantes", value: "15K+" },
    { icon: Award, label: "Prêmios Recebidos", value: "12" },
  ]

  const team = [
    {
      name: "Prof. Dr. Carlos Silva",
      role: "Coordenador de Eventos",
      department: "Reitoria",
      image: "/professor-universit-rio.png",
    },
    {
      name: "Ana Paula Santos",
      role: "Gerente de Projetos",
      department: "Eventos Acadêmicos",
      image: "/gerente-de-projetos.png",
    },
    {
      name: "Roberto Lima",
      role: "Coordenador Técnico",
      department: "Infraestrutura",
      image: "/coordenador-t-cnico.png",
    },
    {
      name: "Marina Costa",
      role: "Especialista em Marketing",
      department: "Comunicação",
      image: "/especialista-marketing.png",
    },
  ]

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
            <span className="text-muted-foreground">Sobre</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Início
            </a>
            <a href="/eventos" className="text-sm font-medium hover:text-primary transition-colors">
              Eventos
            </a>
            <a href="/contato" className="text-sm font-medium hover:text-primary transition-colors">
              Contato
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Sobre a <span className="text-primary">UNIMAR Eventos</span>
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto">
            Há mais de 25 anos organizando eventos que transformam a experiência acadêmica e conectam a comunidade
            universitária com o conhecimento e a inovação.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center border-primary/20">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossa Missão</h2>
              <p className="text-xl text-muted-foreground">
                Conectar conhecimento, pessoas e oportunidades através de eventos excepcionais
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    Excelência Acadêmica
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Promovemos eventos que elevam o padrão acadêmico e científico da universidade, conectando estudantes
                    com as últimas tendências e descobertas.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary" />
                    Comunidade Unida
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Criamos espaços de encontro e networking que fortalecem os laços entre alunos, professores,
                    funcionários e a comunidade externa.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    Inovação Constante
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Utilizamos as mais modernas tecnologias e metodologias para criar experiências memoráveis e
                    impactantes em cada evento.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossa Equipe</h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              Profissionais dedicados que trabalham incansavelmente para criar eventos excepcionais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4">
                    <img
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-1">{member.role}</p>
                  <Badge variant="secondary">{member.department}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossa História</h2>
              <p className="text-xl text-muted-foreground">
                Décadas de dedicação à excelência em eventos universitários
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  1999
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Fundação do Departamento</h3>
                  <p className="text-muted-foreground">
                    Criação do departamento de eventos da UNIMAR com foco em atividades acadêmicas e científicas.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  2005
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Expansão Nacional</h3>
                  <p className="text-muted-foreground">
                    Início da organização de eventos com alcance nacional, atraindo participantes de todo o Brasil.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  2015
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Era Digital</h3>
                  <p className="text-muted-foreground">
                    Implementação de tecnologias digitais e plataformas online para gestão e participação em eventos.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                  2024
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Plataforma Integrada</h3>
                  <p className="text-muted-foreground">
                    Lançamento da nova plataforma integrada para gestão completa de eventos universitários.
                  </p>
                </div>
              </div>
            </div>
          </div>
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
              <h4 className="font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-primary-foreground/80">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Av. Hygino Muzzi Filho, 1001</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>(14) 2105-4000</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>eventos@unimar.br</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Horário de Funcionamento</h4>
              <div className="space-y-2 text-primary-foreground/80">
                <p>Segunda a Sexta: 8h às 18h</p>
                <p>Sábado: 8h às 12h</p>
                <p>Domingo: Fechado</p>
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
