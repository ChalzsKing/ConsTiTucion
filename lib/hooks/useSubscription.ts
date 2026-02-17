import { useSubscriptionContext } from '../subscription/subscription-context'

export interface Subscription {
  id: string
  user_id: string
  plan_type: 'free' | 'pro' | 'annual'
  status: 'active' | 'canceled' | 'expired' | 'past_due' | 'trialing'
  stripe_customer_id?: string
  stripe_subscription_id?: string
  stripe_price_id?: string
  current_period_start?: string
  current_period_end?: string
  trial_ends_at?: string
  cancel_at_period_end: boolean
  canceled_at?: string
  created_at: string
  updated_at: string
}

export interface UsageLimits {
  id: string
  user_id: string
  period_start: string
  period_end: string
  general_exams_taken: number
  general_exams_limit: number
  title_exams_count: Record<string, number>
  title_exams_limit: number
  created_at: string
  updated_at: string
}

export interface SubscriptionHook {
  // Estado
  subscription: Subscription | null
  usageLimits: UsageLimits | null
  loading: boolean
  error: string | null

  // Funciones de verificación
  isPro: () => boolean
  isFree: () => boolean
  canTakeGeneralExam: () => boolean
  canTakeTitleExam: (titleId: string) => boolean
  hasFeatureAccess: (feature: string) => boolean

  // Funciones de actualización
  incrementGeneralExamCount: () => Promise<void>
  incrementTitleExamCount: (titleId: string) => Promise<void>
  refreshLimits: () => Promise<void>

  // Información útil
  getGeneralExamsRemaining: () => number
  getTitleExamCount: (titleId: string) => number
}

export function useSubscription(): SubscriptionHook {
  return useSubscriptionContext()
}
