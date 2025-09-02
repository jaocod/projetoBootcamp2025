"use client"

import type React from "react"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setShowSuccess(true)
    setIsSubmitting(false)
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" })

    setTimeout(() => setShowSuccess(false), 5000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      details: ["Av. Hygino Muzzi Filho, 1001", "Marília - SP, 17525-902"],
      color: "text-blue-600",
    },
    {
      icon: Phone,
      title: "Telefone",
      details: ["(14) 2105-4000", "(14) 2105-4001"],
      color: "text-green-600",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["eventos@unimar.br", "contato@unimar.br"],
      color: "text-purple-600",
    },
    {
      icon: Clock,
      title: "Horário",
      details: ["Seg-Sex: 8h às 18h", "Sáb: 8h às 12h"],
      color: "text-orange-600",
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
            <span className="text-muted-foreground">Contato</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Início
            </a>
            <a href="/eventos" className="text-sm font-medium hover:text-primary transition-colors">
              Eventos
            </a>
            <a href="/sobre" className="text-sm font-medium hover:text-primary transition-colors">
              Sobre
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
            Entre em <span className="text-primary">Contato</span>
          </h1>
          <p className="text-xl text-muted-foreground text-balance mb-8 max-w-2xl mx-auto">
            Estamos aqui para ajudar você a organizar eventos incríveis ou esclarecer qualquer dúvida sobre nossa
            plataforma.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className={`w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4`}>
                    <info.icon className={`w-8 h-8 ${info.color}`} />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-muted-foreground text-sm">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    Envie sua Mensagem
                  </CardTitle>
                  <CardDescription>
                    Preencha o formulário abaixo e entraremos em contato em até 24 horas.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {showSuccess && (
                    <Alert className="mb-6 border-green-200 bg-green-50">
                      <AlertDescription className="text-green-800">
                        Mensagem enviada com sucesso! Entraremos em contato em breve.
                      </AlertDescription>
                    </Alert>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nome Completo</Label>
                        <Input
                          id="name"
                          placeholder="Seu nome completo"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="seu@email.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Telefone</Label>
                        <Input
                          id="phone"
                          placeholder="(14) 99999-9999"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Assunto</Label>
                        <Select value={formData.subject} onValueChange={(value) => handleInputChange("subject", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o assunto" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="evento-publico">Evento Público</SelectItem>
                            <SelectItem value="evento-privado">Evento Privado</SelectItem>
                            <SelectItem value="suporte-tecnico">Suporte Técnico</SelectItem>
                            <SelectItem value="parcerias">Parcerias</SelectItem>
                            <SelectItem value="outros">Outros</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Mensagem</Label>
                      <Textarea
                        id="message"
                        placeholder="Descreva sua solicitação ou dúvida..."
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? (
                        "Enviando..."
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Enviar Mensagem
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Map and Additional Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Localização</CardTitle>
                  <CardDescription>Visite nosso campus e conheça nossa estrutura</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                    <div className="text-center">
                      <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
                      <p className="text-muted-foreground">Mapa Interativo</p>
                      <p className="text-sm text-muted-foreground">
                        Av. Hygino Muzzi Filho, 1001
                        <br />
                        Marília - SP, 17525-902
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Como chegar:</strong>
                    </p>
                    <p>• De carro: Acesso pela Rodovia Raposo Tavares</p>
                    <p>• Transporte público: Linhas 101, 102 e 105</p>
                    <p>• Estacionamento gratuito disponível</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Atendimento Especializado</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">Eventos Corporativos</p>
                      <p className="text-sm text-muted-foreground">Organização de congressos, seminários e workshops</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">Eventos Acadêmicos</p>
                      <p className="text-sm text-muted-foreground">
                        Defesas, colações de grau e atividades científicas
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium">Suporte Técnico</p>
                      <p className="text-sm text-muted-foreground">Assistência com equipamentos e plataforma digital</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas Frequentes</h2>
            <p className="text-xl text-muted-foreground">Respostas para as dúvidas mais comuns</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Como posso criar um evento na plataforma?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Para criar um evento, você precisa ter uma conta de organizador. Entre em contato conosco para
                  solicitar acesso e receber as instruções completas.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Qual a diferença entre eventos públicos e privados?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Eventos públicos são abertos a toda comunidade, enquanto eventos privados são restritos a membros
                  específicos da universidade, como alunos, professores ou funcionários.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Como faço para me inscrever em um evento?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Para eventos públicos, basta clicar no botão "Inscrever-se". Para eventos privados, você precisa fazer
                  login com sua conta de aluno da UNIMAR.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Posso cancelar minha inscrição?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Sim, você pode cancelar sua inscrição até 24 horas antes do evento. Entre em contato conosco ou acesse
                  sua área do usuário para fazer o cancelamento.
                </p>
              </CardContent>
            </Card>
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
              <h4 className="font-semibold mb-4">Contato Rápido</h4>
              <div className="space-y-2 text-primary-foreground/80">
                <p>(14) 2105-4000</p>
                <p>eventos@unimar.br</p>
                <p>Seg-Sex: 8h às 18h</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Redes Sociais</h4>
              <div className="space-y-2 text-primary-foreground/80">
                <p>@unimaroficial</p>
                <p>UNIMAR Oficial</p>
                <p>linkedin.com/unimar</p>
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
