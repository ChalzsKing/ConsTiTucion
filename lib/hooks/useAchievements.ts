'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase-client'
import { useAuth } from '@/lib/auth/auth-context'
import { BADGES, Badge } from '@/lib/gamification/badges'
import { useXP, UserXPState } from './useXP'
import { v4 as uuidv4 } from 'uuid'
import { showAchievementToast } from '@/components/gamification/achievement-toast'
// Note: If uuid package not installed, we can let DB handle ID or generate simple random.
// But we actually only insert user_id and badge_id into user_achievements (db generates ID).

export function useAchievements() {
  const { user } = useAuth()
  const { addXP } = useXP()
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  const loadAchievements = useCallback(async () => {
    if (!user) {
      setUnlockedBadges([])
      setLoading(false)
      return
    }

    try {
      const { data, error } = await supabase
        .from('user_achievements')
        .select('badge_id')
        .eq('user_id', user.id)

      if (error) throw error

      setUnlockedBadges(data?.map(a => a.badge_id) || [])
    } catch (error) {
      console.error('Error loading achievements:', error)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    loadAchievements()
  }, [loadAchievements])

  // Function to check metrics against badge criteria
  const checkAchievements = async (metrics: {
    articlesCompleted?: number
    titlesCompleted?: string[]
    examsTaken?: number
    examScore?: number // For specific single-exam badges
    streakDays?: number
  }) => {
    if (!user) return []

    const newlyUnlocked: Badge[] = []

    // Iterate through all badges
    for (const badge of BADGES) {
      // Skip if already unlocked
      if (unlockedBadges.includes(badge.id)) continue

      let unlocked = false

      switch (badge.criteria.type) {
        case 'articles_completed':
          if (metrics.articlesCompleted !== undefined && metrics.articlesCompleted >= badge.criteria.value) {
            unlocked = true
          }
          break
        case 'exam_taken':
          if (metrics.examsTaken !== undefined && metrics.examsTaken >= badge.criteria.value) {
            unlocked = true
          }
          break
        case 'exam_score':
          // Unique case: check if THIS specific exam score met the criteria
          // Or if we track "max score ever". For now, assuming caller passes current exam score.
          if (metrics.examScore !== undefined && metrics.examScore >= badge.criteria.value) {
            unlocked = true
          }
          break
        case 'streak_days':
          if (metrics.streakDays !== undefined && metrics.streakDays >= badge.criteria.value) {
            unlocked = true
          }
          break
        case 'title_completed':
          if (metrics.titlesCompleted !== undefined && badge.criteria.meta) {
            if (metrics.titlesCompleted.includes(badge.criteria.meta)) {
              unlocked = true
            }
          }
          break
      }

      if (unlocked) {
        newlyUnlocked.push(badge)
      }
    }

    if (newlyUnlocked.length > 0) {
      // 1. Persist to DB
      const inserts = newlyUnlocked.map(b => ({
        user_id: user.id,
        badge_id: b.id,
        unlocked_at: new Date().toISOString()
      }))

      const { error } = await supabase
        .from('user_achievements')
        .insert(inserts)
        .select() // to confirm

      if (!error) {
        // 2. Add XP for badges
        let totalXPMultiplied = 0
        for (const badge of newlyUnlocked) {
          totalXPMultiplied += badge.xpReward
          // Show toast
          showAchievementToast(badge)
        }
        await addXP(totalXPMultiplied, 'badge_unlocked')

        // 3. Update local state
        setUnlockedBadges(prev => [...prev, ...newlyUnlocked.map(b => b.id)])
      } else {
        console.error('Error saving unlocked badges:', error)
      }
    }

    return newlyUnlocked
  }

  return {
    unlockedBadges,
    loading,
    checkAchievements,
    refreshAchievements: loadAchievements
  }
}
