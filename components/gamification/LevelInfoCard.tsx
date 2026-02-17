import { useXP } from '@/lib/hooks/useXP'
import { useAchievements } from '@/lib/hooks/useAchievements'
import { Badge } from '@/components/ui/badge'
import { BADGES } from '@/lib/gamification/badges'

export function LevelInfoCard() {
    const { level, totalXP, loading: xpLoading, nextLevelXP } = useXP()
    const { unlockedBadges, loading: badgesLoading } = useAchievements()

    if (xpLoading || badgesLoading) return <div>Cargando...</div>

    const unlockedCount = unlockedBadges.length
    const totalBadges = BADGES.length

    return (
        <>
            <div className="flex justify-between items-center">
                <span>Nivel Actual</span>
                <Badge variant="default">
                    Nivel {level}
                </Badge>
            </div>
            <div className="flex justify-between items-center">
                <span>XP Total</span>
                <Badge variant="secondary">
                    {totalXP} XP
                </Badge>
            </div>
            <div className="flex justify-between items-center">
                <span>Siguiente Nivel</span>
                <Badge variant="outline">
                    {nextLevelXP - (totalXP % 100)} XP resta
                </Badge>
            </div>
            <div className="flex justify-between items-center">
                <span>Logros</span>
                <Badge variant="secondary">
                    {unlockedCount} / {totalBadges}
                </Badge>
            </div>
        </>
    )
}
