"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { ArticulosView } from "@/components/articulos-view"
import { StudyFlow } from "@/components/study-flow"
import { ExamenesView } from "@/components/examenes-view"
import { ExamFlow } from "@/components/exam-flow"
import { ExamResults } from "@/components/exam-results"
import { EstadisticasView } from "@/components/estadisticas-view"
import { PerfilView } from "@/components/perfil-view"
import { LogrosView } from "@/components/logros-view"
import { LandingPage } from "@/components/landing-page"
import type { Article } from "@/lib/constitution-data"
import type { ExamQuestion } from "@/lib/exam-data"
import { constitutionData } from "@/lib/constitution-data"
import { useAuth } from "@/lib/auth/auth-context"
import { supabase, testSupabaseConnection } from "@/lib/supabase-client"
import { useProgress } from "@/lib/hooks/useUnifiedProgressContext"
import { useXP } from "@/lib/hooks/useXP"
import { useAchievements } from "@/lib/hooks/useAchievements"
import { Loader2 } from "lucide-react"

type AppState = "main" | "studying" | "exam" | "exam-results"

export default function HomePage() {
  const { user, loading: authLoading } = useAuth()
  const [activeSection, setActiveSection] = useState("articulos")
  const [appState, setAppState] = useState<AppState>("main")
  const [studyingArticle, setStudyingArticle] = useState<Article | null>(null)
  const [examData, setExamData] = useState<{ questions: ExamQuestion[]; title: string } | null>(null)
  const [examResults, setExamResults] = useState<any>(null)
  const [refreshKey, setRefreshKey] = useState(0) // Key para forzar refresh
  const [testResult, setTestResult] = useState<string | null>(null)

  // HOOK UNIFICADO
  const { saveExamResult } = useProgress()
  const { addXP } = useXP()
  const { checkAchievements } = useAchievements()

  // Initialize progress logic removed from here as it should be handled inside Context mostly
  useEffect(() => {
    console.log('Main Page Mounted - User:', user?.email)
  }, [user])

  const handleStartArticle = (article: Article) => {
    setStudyingArticle(article)
    setAppState("studying")
  }

  const handleStudyComplete = (success: boolean, nextArticleNumber?: number) => {
    console.log(`Study completed for article ${studyingArticle?.number}: ${success ? "Success" : "Failed"}`)

    if (nextArticleNumber) {
      handleNavigateToArticle(nextArticleNumber)
    } else {
      setStudyingArticle(null)
      setAppState("main")
    }
    // Forzar refresh de datos
    setRefreshKey(prev => prev + 1)
  }

  const handleStartExam = (questions: ExamQuestion[], title: string) => {
    setExamData({ questions, title })
    setAppState("exam")
  }

  const handleExamComplete = async (results: any) => {
    setExamResults(results)
    setAppState("exam-results")

    // Guardar resultados en Supabase
    try {
      console.log('Saving exam results...', results)
      await saveExamResult(results)

      // 🎮 Gamificación
      const xpReward = Math.round(results.score * 2) // 2 XP por pregunta correcta
      if (xpReward > 0) {
        await addXP(xpReward, 'exam_completed')
      }

      // Check Badges
      await checkAchievements({
        examScore: results.percentage,
        examsTaken: 1
      })

      console.log('Results saved successfully')
    } catch (error) {
      console.error('Error saving exam results:', error)
    }

    // Forzar refresh de datos después del examen
    setRefreshKey(prev => prev + 1)
  }

  const handleBackToMain = () => {
    setAppState("main")
    setStudyingArticle(null)
    setExamData(null)
    setExamResults(null)
  }

  const handleViewStats = () => {
    setActiveSection("estadisticas")
    setAppState("main")
    setExamResults(null)
  }

  const handleRetakeExam = async () => {
    if (examResults && examData) {
      try {
        // Regenerate fresh questions for the same exam type
        let newQuestions: ExamQuestion[] = []

        if (examData.title.includes("General")) {
          // Import function dynamically to avoid circular dependencies
          const { generateGeneralExam } = await import("@/lib/exam-data")
          newQuestions = await generateGeneralExam(20)
        } else {
          // Extract title ID for specific title exams
          const titleMatch = examData.title.match(/Título\s+(I{1,3}|IV|V|VI{1,3}|IX?)/i)
          if (titleMatch) {
            const { generateTitleExam } = await import("@/lib/exam-data")
            const romanToId: { [key: string]: string } = {
              'I': 'titulo1', 'II': 'titulo2', 'III': 'titulo3',
              'IV': 'titulo4', 'V': 'titulo5', 'VI': 'titulo6',
              'VII': 'titulo7', 'VIII': 'titulo8', 'IX': 'titulo9', 'X': 'titulo10'
            }
            const titleId = romanToId[titleMatch[1].toUpperCase()]
            if (titleId) {
              newQuestions = await generateTitleExam(titleId, 10)
            }
          }
        }

        if (newQuestions.length > 0) {
          setExamData({
            questions: newQuestions,
            title: examData.title
          })
          setExamResults(null)
          setAppState("exam")
        } else {
          console.warn("No se pudieron generar nuevas preguntas")
        }
      } catch (error) {
        console.error("Error al regenerar examen:", error)
        // Fallback: usar las preguntas existentes
        setExamResults(null)
        setAppState("exam")
      }
    }
  }

  const handleStudyMistakes = () => {
    if (examResults) {
      // Create a new exam with only the incorrect questions
      const incorrectQuestions = examResults.incorrectAnswers.map((q: any) => ({
        ...q,
        userAnswer: undefined, // Reset user answer
        isCorrect: undefined   // Reset correctness flag
      }))

      if (incorrectQuestions.length > 0) {
        setExamData({
          questions: incorrectQuestions,
          title: `Repaso de Errores: ${examResults.examTitle}`
        })
        setExamResults(null)
        setAppState("exam")
      }
    }
  }

  const handleNavigateToArticle = (articleNumber: number) => {
    // Buscar el artículo por número en los datos de la constitución
    const allArticles = constitutionData.flatMap(title => title.articles)
    const targetArticle = allArticles.find(article => article.number === articleNumber)

    if (targetArticle) {
      setStudyingArticle(targetArticle)
      // Asegurar que seguimos en modo estudio (por si acaso vinieramos de otro estado en el futuro)
      setAppState("studying")
    }
  }

  // --- RENDERING LOGIC ---

  if (authLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="text-muted-foreground">Cargando ConstiMaster...</p>
        </div>
      </div>
    )
  }

  // Si no hay usuario, mostrar Landing Page
  if (!user) {
    return <LandingPage />
  }

  // --- APP LOGIC (Authenticated) ---

  // Render different app states
  if (appState === "studying" && studyingArticle) {
    return (
      <StudyFlow
        key={studyingArticle.number} // Force remount on article change
        article={studyingArticle}
        onComplete={handleStudyComplete}
        onBack={handleBackToMain}
        onNavigateToArticle={handleNavigateToArticle}
      />
    )
  }

  if (appState === "exam" && examData) {
    return (
      <ExamFlow
        questions={examData.questions}
        examTitle={examData.title}
        onComplete={handleExamComplete}
        onBack={handleBackToMain}
      />
    )
  }

  if (appState === "exam-results" && examResults) {
    return (
      <ExamResults
        results={examResults}
        onBackToExams={() => {
          setActiveSection("examenes")
          handleBackToMain()
        }}
        onViewStats={handleViewStats}
        onRetakeExam={handleRetakeExam}
        onStudyMistakes={handleStudyMistakes}
      />
    )
  }

  // Main app with sidebar
  const renderContent = () => {
    switch (activeSection) {
      case "articulos":
        return <ArticulosView key={refreshKey} onStartArticle={handleStartArticle} onStartExam={handleStartExam} />
      case "examenes":
        return <ExamenesView onStartExam={handleStartExam} />
      case "estadisticas":
        return <EstadisticasView key={refreshKey} />
      case "perfil":
        return <PerfilView />
      default:
        return <ArticulosView key={refreshKey} onStartArticle={handleStartArticle} onStartExam={handleStartExam} />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="flex-1 overflow-auto pt-16 md:pt-0">
        <button
          onClick={async () => {
            setTestResult("Testing connection...");
            const result = await testSupabaseConnection();
            if (result.success) {
              setTestResult("Connection successful! Check console for data.");
            } else {
              setTestResult(`Connection failed: ${result.error}. Check console for details.`);
            }
          }}
          className="hidden p-2 bg-blue-500 text-white rounded m-4" // Hidden by default, can facilitate debug
        >
          Test Supabase Connection
        </button>
        {testResult && <p className="m-4 text-xs text-muted-foreground">{testResult}</p>}
        {renderContent()}
      </main>
    </div>
  )
}
