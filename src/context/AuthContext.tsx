import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { SupabaseClient, User } from '@supabase/supabase-js'
import type { CurrencyCode, Language } from '../i18n'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import {
  AuthContext,
  type AmazonVsLocalPlanPayload,
  type AuthActionResult,
  type AuthContextValue,
  type AuthUser,
  type CalculatorPlanPayload,
  type DebtPayoffPlanPayload,
  type ExpenseRadiographyPlanPayload,
  type NewSavedPlanInput,
  type OpsVsPayrollPlanPayload,
  type PlanType,
  type SaveVsDebtPlanPayload,
  type SavedPlan,
  type SelfBenefitsPlanPayload,
} from './authContextStore'

const LOCAL_USERS_KEY = 'slp-local-auth-users'
const LOCAL_SESSION_KEY = 'slp-local-auth-session'
const PLANS_KEY_PREFIX = 'slp-saved-plans:'

const SAVED_PLANS_COLUMNS =
  'id, user_id, title, tool_type, currency, payload, created_at'

interface StoredLocalUser {
  id: string
  email: string
  name: string
  password: string
}

interface SupabaseSavedPlanPayload {
  entityName?: string
  rateSummary?: string
  language?: Language
  calculatorData?: CalculatorPlanPayload
  debtPayoffData?: DebtPayoffPlanPayload
  opsVsPayrollData?: OpsVsPayrollPlanPayload
  expenseRadiographyData?: ExpenseRadiographyPlanPayload
  saveVsDebtData?: SaveVsDebtPlanPayload
  selfBenefitsData?: SelfBenefitsPlanPayload
  amazonVsLocalData?: AmazonVsLocalPlanPayload
}

interface SupabaseSavedPlanRow {
  id: string
  user_id: string
  title: string
  tool_type: string
  currency: string
  payload: SupabaseSavedPlanPayload | null
  created_at: string
}

function generatePlanId(): string {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID()
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const rand = (Math.random() * 16) | 0
    const val = char === 'x' ? rand : (rand & 0x3) | 0x8
    return val.toString(16)
  })
}

function getPlansStorageKey(userId: string | undefined): string {
  return `${PLANS_KEY_PREFIX}${userId ?? 'guest'}`
}

function readLocalStorageJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeLocalStorageJson(key: string, value: unknown): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage access errors
  }
}

function removeLocalStorageKey(key: string): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Ignore storage access errors
  }
}

function readPlansForUser(userId: string | undefined): SavedPlan[] {
  const parsed = readLocalStorageJson<unknown>(getPlansStorageKey(userId), [])
  return Array.isArray(parsed) ? (parsed as SavedPlan[]) : []
}

function mergeGuestPlansIntoUser(userId: string): {
  merged: SavedPlan[]
  migratedGuestPlans: SavedPlan[]
} {
  const guestPlans = readPlansForUser(undefined)
  const userPlans = readPlansForUser(userId)

  if (guestPlans.length === 0) {
    return { merged: userPlans, migratedGuestPlans: [] }
  }

  const existingIds = new Set(userPlans.map((plan) => plan.id))
  const migratedGuestPlans = guestPlans
    .filter((plan) => !existingIds.has(plan.id))
    .map((plan) => ({ ...plan, userId }))

  const merged = [...migratedGuestPlans, ...userPlans]
  writeLocalStorageJson(getPlansStorageKey(userId), merged)
  removeLocalStorageKey(getPlansStorageKey(undefined))
  return { merged, migratedGuestPlans }
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}

function currencyToDefaultLanguage(currency: CurrencyCode): Language {
  if (currency === 'USD') return 'en'
  if (currency === 'BRL') return 'pt'
  return 'es'
}

function toAuthUser(sbUser: User): AuthUser {
  return {
    id: sbUser.id,
    email: sbUser.email ?? '',
    name:
      (sbUser.user_metadata?.name as string | undefined) ||
      sbUser.email?.split('@')[0] ||
      'Account',
    mode: 'supabase',
  }
}

function toSupabaseRow(plan: SavedPlan, userId: string): SupabaseSavedPlanRow {
  return {
    id: plan.id,
    user_id: userId,
    title: plan.name,
    tool_type: plan.type,
    currency: plan.currency,
    payload: {
      entityName: plan.entityName,
      rateSummary: plan.rateSummary,
      language: plan.language,
      calculatorData: plan.calculatorData,
      debtPayoffData: plan.debtPayoffData,
      opsVsPayrollData: plan.opsVsPayrollData,
      expenseRadiographyData: plan.expenseRadiographyData,
      saveVsDebtData: plan.saveVsDebtData,
      selfBenefitsData: plan.selfBenefitsData,
      amazonVsLocalData: plan.amazonVsLocalData,
    },
    created_at: plan.createdAt,
  }
}

function parsePlanType(rawType: string): PlanType {
  if (rawType === 'debt-payoff') return 'debt-payoff'
  if (rawType === 'ops-vs-payroll') return 'ops-vs-payroll'
  if (rawType === 'expense-radiography') return 'expense-radiography'
  if (rawType === 'save-vs-debt') return 'save-vs-debt'
  if (rawType === 'self-benefits') return 'self-benefits'
  if (rawType === 'amazon-vs-local') return 'amazon-vs-local'
  return 'calculator'
}

function mapSupabaseRowToSavedPlan(row: SupabaseSavedPlanRow): SavedPlan {
  const currency: CurrencyCode =
    row.currency === 'USD' || row.currency === 'BRL' ? row.currency : 'COP'
  const payload = row.payload ?? {}

  return {
    id: row.id,
    userId: row.user_id,
    type: parsePlanType(row.tool_type),
    name: row.title,
    entityName: payload.entityName,
    rateSummary: payload.rateSummary ?? '',
    currency,
    language: payload.language ?? currencyToDefaultLanguage(currency),
    createdAt: row.created_at,
    calculatorData: payload.calculatorData,
    debtPayoffData: payload.debtPayoffData,
    opsVsPayrollData: payload.opsVsPayrollData,
    expenseRadiographyData: payload.expenseRadiographyData,
    saveVsDebtData: payload.saveVsDebtData,
    selfBenefitsData: payload.selfBenefitsData,
    amazonVsLocalData: payload.amazonVsLocalData,
  }
}

async function fetchAndSyncSupabasePlans(
  client: SupabaseClient,
  userId: string,
): Promise<SavedPlan[]> {
  const { merged, migratedGuestPlans } = mergeGuestPlansIntoUser(userId)

  if (migratedGuestPlans.length > 0) {
    try {
      await client
        .from('saved_plans')
        .upsert(
          migratedGuestPlans.map((plan) => toSupabaseRow(plan, userId)),
          { onConflict: 'id' },
        )
    } catch {
      // Keep local backup if upload fails
    }
  }

  try {
    const { data, error } = await client
      .from('saved_plans')
      .select(SAVED_PLANS_COLUMNS)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (!error && Array.isArray(data)) {
      const mapped = (data as SupabaseSavedPlanRow[]).map(
        mapSupabaseRowToSavedPlan,
      )
      writeLocalStorageJson(getPlansStorageKey(userId), mapped)
      return mapped
    }
  } catch {
    // Fall back to local cache
  }

  return merged
}

function readInitialLocalUser(): AuthUser | null {
  if (isSupabaseConfigured) return null
  const session = readLocalStorageJson<AuthUser | null>(LOCAL_SESSION_KEY, null)
  if (!session || !session.id || !session.email) return null
  return { ...session, mode: 'local' }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readInitialLocalUser)
  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured)
  const [isSyncingPlans, setIsSyncingPlans] = useState<boolean>(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false)
  const [isPasswordRecovery, setIsPasswordRecovery] = useState<boolean>(false)
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>(() =>
    readPlansForUser(readInitialLocalUser()?.id),
  )

  const refreshPlans = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase || !user || user.mode !== 'supabase') {
      setSavedPlans(readPlansForUser(user?.id))
      return
    }

    setIsSyncingPlans(true)
    try {
      const synced = await fetchAndSyncSupabasePlans(supabase, user.id)
      setSavedPlans(synced)
    } finally {
      setIsSyncingPlans(false)
    }
  }, [user])

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return

    const client = supabase
    let active = true

    const syncSession = async (sbUser: User | null | undefined) => {
      if (!active) return
      if (sbUser) {
        const authUser = toAuthUser(sbUser)
        setUser(authUser)
        setSavedPlans(readPlansForUser(authUser.id))
        setIsSyncingPlans(true)
        try {
          const remotePlans = await fetchAndSyncSupabasePlans(
            client,
            authUser.id,
          )
          if (active) {
            setSavedPlans(remotePlans)
          }
        } finally {
          if (active) {
            setIsSyncingPlans(false)
          }
        }
      } else {
        setUser(null)
        setSavedPlans(readPlansForUser(undefined))
      }
    }

    const init = async () => {
      try {
        const { data } = await client.auth.getSession()
        await syncSession(data.session?.user)
      } finally {
        if (active) {
          setIsLoading(false)
        }
      }
    }

    void init()

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        setIsPasswordRecovery(true)
        setIsAuthModalOpen(true)
      }
      void syncSession(session?.user)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  const openAuthModal = useCallback(() => setIsAuthModalOpen(true), [])
  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false)
    setIsPasswordRecovery(false)
  }, [])
  const clearPasswordRecovery = useCallback(
    () => setIsPasswordRecovery(false),
    [],
  )

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthActionResult> => {
      const cleanEmail = email.trim().toLowerCase()
      if (!isValidEmail(cleanEmail)) {
        return { errorCode: 'invalid-email' }
      }
      if (password.length < 6) {
        return { errorCode: 'password-length' }
      }

      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        })
        if (error) {
          return {
            errorCode: 'wrong-credentials',
            errorMessage: error.message,
          }
        }
        setIsAuthModalOpen(false)
        return {}
      }

      const users = readLocalStorageJson<StoredLocalUser[]>(LOCAL_USERS_KEY, [])
      const found = users.find(
        (u) => u.email.toLowerCase() === cleanEmail && u.password === password,
      )
      if (!found) {
        return { errorCode: 'wrong-credentials' }
      }

      const sessionUser: AuthUser = {
        id: found.id,
        email: found.email,
        name: found.name,
        mode: 'local',
      }
      writeLocalStorageJson(LOCAL_SESSION_KEY, sessionUser)
      setUser(sessionUser)
      setSavedPlans(mergeGuestPlansIntoUser(sessionUser.id).merged)
      setIsAuthModalOpen(false)
      return {}
    },
    [],
  )

  const signUp = useCallback(
    async (
      email: string,
      password: string,
      name?: string,
    ): Promise<AuthActionResult> => {
      const cleanEmail = email.trim().toLowerCase()
      const displayName = name?.trim() || cleanEmail.split('@')[0] || 'Account'

      if (!isValidEmail(cleanEmail)) {
        return { errorCode: 'invalid-email' }
      }
      if (password.length < 6) {
        return { errorCode: 'password-length' }
      }

      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: { name: displayName },
          },
        })
        if (error) {
          return {
            errorCode: 'unknown',
            errorMessage: error.message,
          }
        }
        if (data.user && !data.session) {
          return { needsConfirmation: true }
        }
        setIsAuthModalOpen(false)
        return {}
      }

      const users = readLocalStorageJson<StoredLocalUser[]>(LOCAL_USERS_KEY, [])
      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        return { errorCode: 'email-exists' }
      }

      const newUser: StoredLocalUser = {
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        email: cleanEmail,
        name: displayName,
        password,
      }
      writeLocalStorageJson(LOCAL_USERS_KEY, [...users, newUser])

      const sessionUser: AuthUser = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        mode: 'local',
      }
      writeLocalStorageJson(LOCAL_SESSION_KEY, sessionUser)
      setUser(sessionUser)
      setSavedPlans(mergeGuestPlansIntoUser(sessionUser.id).merged)
      setIsAuthModalOpen(false)
      return {}
    },
    [],
  )

  const requestPasswordReset = useCallback(
    async (email: string): Promise<AuthActionResult> => {
      const cleanEmail = email.trim().toLowerCase()
      if (!isValidEmail(cleanEmail)) {
        return { errorCode: 'invalid-email' }
      }

      if (isSupabaseConfigured && supabase) {
        const redirectTo =
          typeof window !== 'undefined' ? window.location.origin : undefined
        const { error } = await supabase.auth.resetPasswordForEmail(
          cleanEmail,
          redirectTo ? { redirectTo } : undefined,
        )
        if (error) {
          return {
            errorCode: 'unknown',
            errorMessage: error.message,
          }
        }
        return {}
      }

      return { isLocalFallback: true }
    },
    [],
  )

  const updateRecoveredPassword = useCallback(
    async (newPassword: string): Promise<AuthActionResult> => {
      if (newPassword.length < 6) {
        return { errorCode: 'password-length' }
      }

      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.updateUser({
          password: newPassword,
        })
        if (error) {
          return {
            errorCode: 'unknown',
            errorMessage: error.message,
          }
        }
      }

      setIsPasswordRecovery(false)
      return {}
    },
    [],
  )

  const signOut = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
    }
    removeLocalStorageKey(LOCAL_SESSION_KEY)
    setUser(null)
    setSavedPlans(readPlansForUser(undefined))
  }, [])

  const savePlan = useCallback(
    async (input: NewSavedPlanInput): Promise<SavedPlan> => {
      const ownerId = user?.id ?? 'guest'
      const newPlan: SavedPlan = {
        ...input,
        id: generatePlanId(),
        userId: ownerId,
        createdAt: new Date().toISOString(),
      }

      const optimisticPlans = [newPlan, ...savedPlans]
      setSavedPlans(optimisticPlans)
      writeLocalStorageJson(getPlansStorageKey(user?.id), optimisticPlans)

      if (isSupabaseConfigured && supabase && user?.mode === 'supabase') {
        try {
          const { data, error } = await supabase
            .from('saved_plans')
            .insert(toSupabaseRow(newPlan, user.id))
            .select(SAVED_PLANS_COLUMNS)
            .single()

          if (!error && data) {
            const confirmedPlan = mapSupabaseRowToSavedPlan(
              data as SupabaseSavedPlanRow,
            )
            const syncedPlans = [confirmedPlan, ...savedPlans]
            setSavedPlans(syncedPlans)
            writeLocalStorageJson(getPlansStorageKey(user.id), syncedPlans)
            return confirmedPlan
          }
        } catch {
          // Local copy already persisted as fallback
        }
      }

      return newPlan
    },
    [savedPlans, user],
  )

  const deletePlan = useCallback(
    async (planId: string): Promise<void> => {
      const nextPlans = savedPlans.filter((plan) => plan.id !== planId)
      setSavedPlans(nextPlans)
      writeLocalStorageJson(getPlansStorageKey(user?.id), nextPlans)

      if (isSupabaseConfigured && supabase && user?.mode === 'supabase') {
        try {
          await supabase
            .from('saved_plans')
            .delete()
            .eq('id', planId)
            .eq('user_id', user.id)
        } catch {
          // Local deletion already applied
        }
      }
    },
    [savedPlans, user],
  )

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      isSyncingPlans,
      isSupabaseEnabled: isSupabaseConfigured,
      isAuthModalOpen,
      isPasswordRecovery,
      openAuthModal,
      closeAuthModal,
      signIn,
      signUp,
      requestPasswordReset,
      updateRecoveredPassword,
      clearPasswordRecovery,
      signOut,
      savedPlans,
      savePlan,
      deletePlan,
      refreshPlans,
    }),
    [
      user,
      isLoading,
      isSyncingPlans,
      isAuthModalOpen,
      isPasswordRecovery,
      openAuthModal,
      closeAuthModal,
      signIn,
      signUp,
      requestPasswordReset,
      updateRecoveredPassword,
      clearPasswordRecovery,
      signOut,
      savedPlans,
      savePlan,
      deletePlan,
      refreshPlans,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
