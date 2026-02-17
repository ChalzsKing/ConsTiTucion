'use client'

import { BadgeCard } from './badge-card'
import { BADGES, getBadgesByCategory } from '@/lib/gamification/badges'
import { useAchievements } from '@/lib/hooks/useAchievements'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'

export function BadgeDisplay() {
  const { unlockedBadges, loading } = useAchievements()
  const badgesByCategory = getBadgesByCategory()

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground">Cargando logros...</div>
  }

  // Calculate generic progress
  const unlockedCount = unlockedBadges.length
  const totalBadges = BADGES.length
  const progressPercentage = Math.round((unlockedCount / totalBadges) * 100)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Logros</h2>
          <p className="text-muted-foreground">Colecciona medallas completando objetivos</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">{unlockedCount} / {totalBadges}</div>
          <p className="text-xs text-muted-foreground">{progressPercentage}% desbloqueado</p>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="all">Todos</TabsTrigger>
          <TabsTrigger value="study">Estudio</TabsTrigger>
          <TabsTrigger value="exams">Exámenes</TabsTrigger>
          <TabsTrigger value="streaks">Rachas</TabsTrigger>
        </TabsList>

        <ScrollArea className="h-[500px] w-full rounded-md border p-4">
          <TabsContent value="all" className="mt-0">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {BADGES.map(badge => (
                <BadgeCard
                  key={badge.id}
                  badge={badge}
                  isUnlocked={unlockedBadges.includes(badge.id)}
                />
              ))}
            </div>
          </TabsContent>

          {Object.entries(badgesByCategory).map(([category, badges]) => (
            <TabsContent key={category} value={category} className="mt-0">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {badges.map(badge => (
                  <BadgeCard
                    key={badge.id}
                    badge={badge}
                    isUnlocked={unlockedBadges.includes(badge.id)}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </ScrollArea>
      </Tabs>
    </div>
  )
}
