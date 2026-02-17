'use client'

import { BadgeDisplay } from '@/components/gamification/badge-display'
import { Leaderboard } from '@/components/gamification/leaderboard'
import { LevelProgressSidebar } from '@/components/gamification/level-progress-sidebar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Trophy, Star } from 'lucide-react'

export function LogrosView() {
  return (
    <div className="container mx-auto p-4 md:p-6 space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Trophy className="w-8 h-8 text-yellow-500" />
          Centro de Logros
        </h1>
        <p className="text-muted-foreground">
          Sigue tu progreso, sube de nivel y compite con otros estudiantes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Stats & Leaderboard */}
        <div className="space-y-6 md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 text-primary" />
                Tu Nivel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <LevelProgressSidebar />
            </CardContent>
          </Card>

          <Leaderboard />
        </div>

        {/* Right Column: Badges */}
        <div className="md:col-span-2">
          <BadgeDisplay />
        </div>
      </div>
    </div>
  )
}
