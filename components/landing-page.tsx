"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, BookOpen, Trophy, BarChart3, Shield, ArrowRight, Brain, Clock } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth/auth-context"

export function LandingPage() {
    const { signInWithProvider } = useAuth()

    const handleGoogleLogin = async () => {
        try {
            await signInWithProvider('google')
        } catch (error) {
            console.error('Error logging in with Google:', error)
        }
    }

    return (
        <div className="flex flex-col min-h-screen">
            {/* Navbar */}
            <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-background sticky top-0 z-50">
                <Link className="flex items-center justify-center gap-2" href="#">
                    <Shield className="h-6 w-6 text-primary" />
                    <span className="font-bold text-xl">ConstiMaster</span>
                </Link>
                <nav className="ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-sm font-medium hover:underline underline-offset-4 flex items-center" href="#features">
                        Características
                    </Link>
                    <Link className="text-sm font-medium hover:underline underline-offset-4 flex items-center" href="#pricing">
                        Planes
                    </Link>
                    <Button onClick={handleGoogleLogin} size="sm">
                        Entrar
                    </Button>
                </nav>
            </header>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-background to-primary/5">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                                    Domina la <span className="text-primary">Constitución Española</span>
                                </h1>
                                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                                    La herramienta definitiva para opositores. Estudia, practica con exámenes reales y gamifica tu aprendizaje para aprobar tu oposición.
                                </p>
                            </div>
                            <div className="space-x-4 pt-4">
                                <Button onClick={handleGoogleLogin} size="lg" className="h-12 px-8 text-lg">
                                    Empezar Ahora
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                                <Button variant="outline" size="lg" className="h-12 px-8 text-lg">
                                    Saber más
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
                    <div className="container px-4 md:px-6">
                        <div className="text-center pb-12">
                            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Todo lo que necesitas para aprobar</h2>
                            <p className="text-muted-foreground mt-2">Diseñado por y para opositores</p>
                        </div>
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            <Card>
                                <CardHeader>
                                    <BookOpen className="h-10 w-10 text-primary mb-2" />
                                    <CardTitle>Estudio Inteligente</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">
                                        Accede a todos los artículos organizados. Marca tu progreso y retoma donde lo dejaste.
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <Brain className="h-10 w-10 text-primary mb-2" />
                                    <CardTitle>Exámenes Personalizados</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">
                                        Miles de preguntas test oficiales. Genera exámenes por título o simulacros generales.
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <Trophy className="h-10 w-10 text-primary mb-2" />
                                    <CardTitle>Gamificación</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">
                                        Gana XP, sube de nivel y desbloquea medallas. Mantén tu racha de estudio diaria.
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <BarChart3 className="h-10 w-10 text-primary mb-2" />
                                    <CardTitle>Estadísticas Detalladas</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">
                                        Analiza tu rendimiento. Identifica tus puntos débiles y mejora día a día.
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <Clock className="h-10 w-10 text-primary mb-2" />
                                    <CardTitle>Tracking de Tiempo</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">
                                        Controla cuánto tiempo dedicas a cada título. Optimiza tu rutina de estudio.
                                    </p>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CheckCircle2 className="h-10 w-10 text-primary mb-2" />
                                    <CardTitle>Resultados Explicados</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">
                                        Entiende por qué fallaste. Revisiones detalladas de cada pregunta del examen.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                                    ¿Listo para conseguir tu plaza?
                                </h2>
                                <p className="mx-auto max-w-[600px] text-primary-foreground/90 md:text-xl">
                                    Únete a miles de opositores que ya estudian con ConstiMaster.
                                </p>
                            </div>
                            <Button onClick={handleGoogleLogin} size="lg" variant="secondary" className="h-12 px-8 text-lg font-bold">
                                Crear Cuenta Gratis
                            </Button>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
                <p className="text-xs text-muted-foreground">
                    © {new Date().getFullYear()} ConstiMaster. Todos los derechos reservados.
                </p>
                <nav className="sm:ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-xs hover:underline underline-offset-4 text-muted-foreground" href="#">
                        Términos de Servicio
                    </Link>
                    <Link className="text-xs hover:underline underline-offset-4 text-muted-foreground" href="#">
                        Privacidad
                    </Link>
                </nav>
            </footer>
        </div>
    )
}
