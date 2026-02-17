'use client'

import { useXP } from '@/lib/hooks/useXP'
import { Progress } from '@/components/ui/progress'
import { Trophy, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

export function LevelProgressSidebar() {
    const { level, currentLevelXP, nextLevelXP, progress, loading } = useXP()

    if (loading) {
        return <div className="h-16 animate-pulse bg-muted/20 rounded-lg" />
    }

    return (
        <div className="p-4 bg-muted/30 rounded-lg border border-border/50 space-y-3">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-yellow-400/10 text-yellow-600 dark:text-yellow-400 rounded-md">
                        <Trophy className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Nivel Conquista</p>
                        <p className="text-lg font-bold leading-none">{level}</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-xs font-medium text-muted-foreground flex items-center justify-end gap-1">
                        <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        {currentLevelXP} <span className="text-muted-foreground/50">/</span> {nextLevelXP}
                    </p>
                </div>
            </div>

            <div className="space-y-1">
                <Progress value={progress} className="h-2" />
                <p className="text-[10px] text-muted-foreground text-right w-full">
                    {progress}% completado
                </p>
            </div>
        </div>
    )
}
