export const LEVEL_BASE_XP = 100;
export const LEVEL_MULTIPLIER = 1.5;

// Calculate level based on total XP
// Formula: Level = floor(log((XP / 100) * (multiplier - 1) + 1) / log(multiplier)) + 1
// Simplified approximate inverse: XP = 100 * (1.5^(level - 1) - 1) / (1.5 - 1) -> roughly geometric
// To keep it simple and match design doc: 
// 1->2: 100 
// 2->3: 150 
// etc.
// Let's use a simpler progressive step or just the formula from the doc:
// xpForNextLevel = 100 * 1.5^(level-1)
export function getXPForLevel(level: number): number {
  if (level <= 1) return 0;
  // This calculates "XP required to REACH this level from 0"
  // Cumulative geometric series sum
  let total = 0;
  for (let i = 1; i < level; i++) {
    total += Math.floor(100 * Math.pow(1.5, i - 1));
  }
  return total;
}

export function calculateLevel(totalXP: number): { level: number; currentLevelXP: number; nextLevelXP: number; progress: number } {
  let level = 1;
  let xpLimit = 100; // XP needed to complete level 1 and go to level 2

  // Iteratively find level (safe for typical RPG ranges)
  while (true) {
    const xpNeededForThisLevel = Math.floor(100 * Math.pow(1.5, level - 1));
    if (totalXP < xpNeededForThisLevel) {
      // User is in 'level', working towards 'level+1'
      // totalXP here is "XP accumulated within this level" in a relative sense? 
      // No, totalXP is global. 
      // Let's refine: totalXP is sufficient to reach Level X.

      // Actually standard approach:
      // totalXP is absolute.
      // We subtract level thresholds until we can't.
      break;
    }
    totalXP -= xpNeededForThisLevel;
    level++;
    // Safety break
    if (level > 100) break;
  }

  // At this point:
  // level = current user level
  // totalXP = remaining XP within this level (progress towards next)
  const xpToNext = Math.floor(100 * Math.pow(1.5, level - 1));
  const progress = Math.min(100, Math.floor((totalXP / xpToNext) * 100));

  return {
    level,
    currentLevelXP: totalXP, // XP earned in current level
    nextLevelXP: xpToNext,   // XP needed to finish current level
    progress
  };
}

export const XP_REWARDS = {
  ARTICLE_COMPLETED: 10,
  TITLE_COMPLETED: 100,
  EXAM_PASSED_50: 20,
  EXAM_PASSED_70: 50,
  EXAM_PASSED_90: 100,
  EXAM_PERFECT: 200,
  DAILY_STREAK: 5,
};
