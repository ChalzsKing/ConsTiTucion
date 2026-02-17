'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase-client'
import { useAuth } from '@/lib/auth/auth-context'
import { calculateLevel, getXPForLevel } from '@/lib/gamification/xp-system'

export interface UserXPState {
    totalXP: number
    level: number
    currentLevelXP: number
    nextLevelXP: number
    progress: number
    loading: boolean
}

export function useXP() {
    const { user } = useAuth()
    const [xpState, setXpState] = useState<UserXPState>({
        totalXP: 0,
        level: 1,
        currentLevelXP: 0,
        nextLevelXP: 100,
        progress: 0,
        loading: true
    })

    const loadXP = useCallback(async () => {
        if (!user) {
            setXpState(prev => ({ ...prev, loading: false }))
            return
        }

        try {
            const { data, error } = await supabase
                .from('user_xp')
                .select('*')
                .eq('user_id', user.id)
                .single()

            if (error && error.code !== 'PGRST116') {
                throw error
            }

            const totalXP = data?.total_xp || 0
            const levelInfo = calculateLevel(totalXP)

            setXpState({
                totalXP,
                level: levelInfo.level,
                currentLevelXP: levelInfo.currentLevelXP,
                nextLevelXP: levelInfo.nextLevelXP,
                progress: levelInfo.progress,
                loading: false
            })

        } catch (error) {
            console.error('Error loading XP:', error)
            setXpState(prev => ({ ...prev, loading: false }))
        }
    }, [user])

    useEffect(() => {
        loadXP()
    }, [loadXP])

    const addXP = async (amount: number, reason: string): Promise<{ newTotalXP: number; leveledUp: boolean; newLevel: number } | null> => {
        if (!user) return null

        // Optimistic update
        const oldLevel = xpState.level
        const newTotalXP = xpState.totalXP + amount
        const newLevelInfo = calculateLevel(newTotalXP)

        setXpState({
            totalXP: newTotalXP,
            level: newLevelInfo.level,
            currentLevelXP: newLevelInfo.currentLevelXP,
            nextLevelXP: newLevelInfo.nextLevelXP,
            progress: newLevelInfo.progress,
            loading: false
        })

        try {
            // Get current XP first to be safe against race conditions if crucial, 
            // but for gamification optimistic + upsert is usually fine.
            // We use RPC or upsert. Let's use upsert with onConflict.

            const { data, error } = await supabase
                .from('user_xp')
                .select('total_xp')
                .eq('user_id', user.id)
                .single()

            const currentDbXP = data?.total_xp || 0
            const finalXP = currentDbXP + amount
            const finalLevelInfo = calculateLevel(finalXP)

            const { error: upsertError } = await supabase
                .from('user_xp')
                .upsert({
                    user_id: user.id,
                    total_xp: finalXP,
                    current_level: finalLevelInfo.level,
                    xp_to_next_level: finalLevelInfo.nextLevelXP,
                    updated_at: new Date().toISOString()
                })

            if (upsertError) throw upsertError

            return {
                newTotalXP: finalXP,
                leveledUp: finalLevelInfo.level > oldLevel,
                newLevel: finalLevelInfo.level
            }

        } catch (error) {
            console.error('Error adding XP:', error)
            // Revert optimistic update on error would be ideal here
            loadXP()
            return null
        }
    }

    return {
        ...xpState,
        addXP,
        refreshXP: loadXP
    }
}
