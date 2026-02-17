"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { BookOpen, FileText, BarChart3, User, Shield, CheckCircle2, Trophy, Flame, CreditCard, Menu } from "lucide-react"
import { cn } from "@/lib/utils"
import { useProgress } from "@/lib/hooks/useUnifiedProgressContext"
import { useAchievements } from "@/lib/hooks/useAchievements"
import { useXP } from "@/lib/hooks/useXP"
import { LevelProgressSidebar } from "@/components/gamification/level-progress-sidebar"
import { SubscriptionBadge } from "@/components/subscription/SubscriptionBadge"
import { useRouter } from "next/navigation"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { BADGES } from "@/lib/gamification/badges"

interface SidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const router = useRouter()
  const { overall, loading: progressLoading, getStudyStreak } = useProgress()
  const { unlockedBadges, loading: badgesLoading } = useAchievements()
  const { level, loading: xpLoading } = useXP()
  const [isHydrated, setIsHydrated] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const currentStreak = getStudyStreak()
  const unlockedCount = unlockedBadges.length
  const totalBadges = BADGES.length

  const menuItems = [
    {
      id: "articulos",
      label: "Artículos",
      icon: BookOpen,
      description: "Estudia la Constitución",
    },
    {
      id: "examenes",
      label: "Exámenes",
      icon: FileText,
      description: "Pon a prueba tus conocimientos",
    },
    {
      id: "estadisticas",
      label: "Estadísticas",
      icon: BarChart3,
      description: "Tu progreso y evolución",
    },
    {
      id: "perfil",
      label: "Mi Perfil",
      icon: User,
      description: "Gestiona tu cuenta",
    },
  ]

  // Hidratación del componente
  useEffect(() => {
    setIsHydrated(true)
  }, [])

  const handleSectionChange = (section: string) => {
    onSectionChange(section)
    setIsOpen(false) // Cerrar el menú móvil al seleccionar
  }

  // Contenido del sidebar
  const SidebarContent = () => (
    <div className="w-64 h-full bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo and Title */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-sidebar-foreground">ConstiMaster</h1>
            <p className="text-sm text-muted-foreground">Domina la Constitución</p>
          </div>
        </div>
        <SubscriptionBadge />
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id

          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-12 text-left",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
              onClick={() => handleSectionChange(item.id)}
            >
              <Icon className="w-5 h-5" />
              <div className="flex flex-col items-start">
                <span className="font-medium">{item.label}</span>
                <span className="text-xs opacity-75">{item.description}</span>
              </div>
            </Button>
          )
        })}

        {/* Separador */}
        <div className="border-t my-2" />

        {/* Botón de Facturación */}
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 h-12 text-left text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          onClick={() => {
            router.push('/billing')
            setIsOpen(false)
          }}
        >
          <CreditCard className="w-5 h-5" />
          <div className="flex flex-col items-start">
            <span className="font-medium">Facturación</span>
            <span className="text-xs opacity-75">Gestiona tu plan</span>
          </div>
        </Button>
      </nav>


    </div>
  )

  return (
    <>
      {/* Mobile Header con Menú Hamburguesa */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <h1 className="text-lg font-bold">ConstiMaster</h1>
          </div>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <SidebarContent />
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <SidebarContent />
      </div>
    </>
  )
}
