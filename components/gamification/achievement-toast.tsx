'use client'

import { toast } from 'sonner'
import { Badge } from '@/lib/gamification/badges'
import { Trophy } from 'lucide-react'

// This is a helper function, not a component you render directly.
// You call this function when a badge unlocks.

export function showAchievementToast(badge: Badge) {
  toast.success( // Using success style as base, or can use custom
    <div className="flex items-start gap-4">
      <div className="text-3xl bg-yellow-100 p-2 rounded-full shadow-sm">
        {badge.icon}
      </div>
      <div className="space-y-1">
        <h3 className="font-bold text-base flex items-center gap-2">
          ¡Logro Desbloqueado!
          <Trophy className="w-4 h-4 text-yellow-500 fill-yellow-500" />
        </h3>
        <p className="font-semibold text-foreground">{badge.name}</p>
        <p className="text-xs text-muted-foreground">{badge.description}</p>
        <p className="text-xs font-bold text-yellow-600 mt-1">+{badge.xpReward} XP</p>
      </div>
    </div>,
    {
      duration: 5000,
      className: "border-yellow-400/20 bg-yellow-50/50 dark:bg-yellow-900/10",
    }
  )
}
