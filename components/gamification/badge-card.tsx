import { Badge } from '@/lib/gamification/badges'
import { cn } from '@/lib/utils'
import { Lock } from 'lucide-react'

interface BadgeCardProps {
  badge: Badge
  isUnlocked: boolean
}

export function BadgeCard({ badge, isUnlocked }: BadgeCardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-300",
        isUnlocked
          ? "border-yellow-400/50 bg-yellow-400/10 shadow-[0_0_15px_rgba(250,204,21,0.2)]"
          : "border-muted bg-muted/20 opacity-70 grayscale"
      )}
    >
      <div className="text-4xl mb-2 filter drop-shadow-md">
        {badge.icon}
      </div>

      {!isUnlocked && (
        <div className="absolute top-2 right-2 text-muted-foreground">
          <Lock className="w-4 h-4" />
        </div>
      )}

      <h3 className={cn(
        "text-sm font-bold text-center mb-1",
        isUnlocked ? "text-foreground" : "text-muted-foreground"
      )}>
        {badge.name}
      </h3>

      <p className="text-xs text-center text-muted-foreground line-clamp-2">
        {badge.description}
      </p>

      {isUnlocked && (
        <div className="mt-2 text-xs font-semibold text-yellow-600 dark:text-yellow-400">
          +{badge.xpReward} XP
        </div>
      )}
    </div>
  )
}
