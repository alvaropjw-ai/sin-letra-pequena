import { useEffect, useState, type FormEvent } from 'react'
import { Eye, EyeOff, Lock, Mail, ShieldCheck, User, X } from 'lucide-react'
import { useAuth } from '../context/authContextStore'
import { useLanguage } from '../context/LanguageContext'

type AuthModalMode = 'signin' | 'signup' | 'forgot'

export function AuthModal() {
  const { t } = useLanguage()
  const {
    isAuthModalOpen,
    isPasswordRecovery,
    closeAuthModal,
    signIn,
    signUp,
    requestPasswordReset,
    updateRecoveredPassword,
    clearPasswordRecovery,
    isSupabaseEnabled,
  } = useAuth()

  const [mode, setMode] = useState<AuthModalMode>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [prevModalOpen, setPrevModalOpen] = useState(isAuthModalOpen)
  const [errorText, setErrorText] = useState<string | null>(null)
  const [infoText, setInfoText] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isAuthModalOpen !== prevModalOpen) {
    setPrevModalOpen(isAuthModalOpen)
    if (!isAuthModalOpen) {
      setShowPassword(false)
      setErrorText(null)
      setInfoText(null)
      setNewPassword('')
      setMode('signin')
    }
  }

  useEffect(() => {
    if (!isAuthModalOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setShowPassword(false)
        closeAuthModal()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isAuthModalOpen, closeAuthModal])

  if (!isAuthModalOpen) return null

  function handleClose() {
    setShowPassword(false)
    clearPasswordRecovery()
    closeAuthModal()
  }

  function switchMode(nextMode: AuthModalMode) {
    setMode(nextMode)
    setShowPassword(false)
    setErrorText(null)
    setInfoText(null)
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setErrorText(null)
    setInfoText(null)
    setIsSubmitting(true)

    try {
      if (isPasswordRecovery) {
        const result = await updateRecoveredPassword(newPassword)
        if (result.errorCode === 'password-length') {
          setErrorText(t.auth.errorPasswordLength)
          return
        }
        if (result.errorCode) {
          setErrorText(result.errorMessage ?? t.auth.errorWrongCredentials)
          return
        }
        setNewPassword('')
        setInfoText(t.auth.newPasswordSuccess)
        return
      }

      if (mode === 'forgot') {
        const result = await requestPasswordReset(email)
        if (result.errorCode === 'invalid-email') {
          setErrorText(t.auth.errorInvalidEmail)
          return
        }
        if (result.errorCode) {
          setErrorText(result.errorMessage ?? t.auth.errorWrongCredentials)
          return
        }
        if (result.isLocalFallback) {
          setInfoText(t.auth.resetLocalModeNotice)
          return
        }
        setInfoText(t.auth.resetEmailSentSuccess)
        return
      }

      const result =
        mode === 'signin'
          ? await signIn(email, password)
          : await signUp(email, password, name)

      if (result.needsConfirmation) {
        setInfoText(t.auth.successSignUpConfirm)
        return
      }

      if (result.errorCode) {
        switch (result.errorCode) {
          case 'invalid-email':
            setErrorText(t.auth.errorInvalidEmail)
            break
          case 'password-length':
            setErrorText(t.auth.errorPasswordLength)
            break
          case 'wrong-credentials':
            setErrorText(t.auth.errorWrongCredentials)
            break
          case 'email-exists':
            setErrorText(t.auth.errorEmailExists)
            break
          default:
            setErrorText(result.errorMessage ?? t.auth.errorWrongCredentials)
        }
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const headerTitle = isPasswordRecovery
    ? t.auth.newPasswordTitle
    : mode === 'forgot'
      ? t.auth.resetPasswordTitle
      : mode === 'signin'
        ? t.auth.modalTitleSignIn
        : t.auth.modalTitleSignUp

  const headerSubtitle = isPasswordRecovery
    ? t.auth.newPasswordSubtitle
    : mode === 'forgot'
      ? t.auth.resetPasswordSubtitle
      : t.auth.modalSubtitle

  return (
    <div
      className="slp-no-print fixed inset-0 z-50 flex items-center justify-center bg-ui-header/50 p-4 backdrop-blur-sm print:hidden"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="slp-card w-full max-w-md rounded-2xl border border-ui-card-border border-t-4 border-t-ui-accent-warm bg-ui-card p-6 shadow-2xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-ui-card-border pb-4">
          <div>
            <h2
              id="auth-modal-title"
              className="text-xl font-extrabold tracking-tight text-ui-ink"
            >
              {headerTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ui-ink-muted sm:text-sm">
              {headerSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t.auth.closeAria}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ui-box-border bg-ui-box text-ui-cta transition-colors hover:bg-ui-box-alt hover:text-ui-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Selector Iniciar sesión / Crear cuenta (oculto en recuperación) */}
        {!isPasswordRecovery && mode !== 'forgot' && (
          <div
            role="tablist"
            className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-ui-box-border bg-ui-box p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              onClick={() => switchMode('signin')}
              className={`rounded-lg py-2 text-xs font-bold transition-all sm:text-sm ${
                mode === 'signin'
                  ? 'bg-ui-cta text-white shadow-xs hover:bg-ui-cta-hover'
                  : 'text-ui-ink-muted hover:text-ui-ink'
              }`}
            >
              {t.auth.tabSignIn}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => switchMode('signup')}
              className={`rounded-lg py-2 text-xs font-bold transition-all sm:text-sm ${
                mode === 'signup'
                  ? 'bg-ui-cta text-white shadow-xs hover:bg-ui-cta-hover'
                  : 'text-ui-ink-muted hover:text-ui-ink'
              }`}
            >
              {t.auth.tabSignUp}
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {isPasswordRecovery ? (
            <div>
              <label
                htmlFor="auth-new-password"
                className="block text-xs font-bold text-ui-ink"
              >
                {t.auth.newPasswordLabel}
              </label>
              <div className="relative mt-1.5 flex items-center">
                <Lock
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-ui-cta"
                />
                <input
                  id="auth-new-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={t.auth.passwordPlaceholder}
                  className="w-full rounded-xl border border-ui-card-border bg-ui-footer py-2.5 pl-10 pr-11 text-sm font-medium text-ui-ink outline-none transition focus:border-ui-cta focus:bg-white focus:ring-2 focus:ring-ui-cta/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword ? t.auth.hidePassword : t.auth.showPassword
                  }
                  title={
                    showPassword ? t.auth.hidePassword : t.auth.showPassword
                  }
                  className="absolute right-2 rounded-lg p-1.5 text-ui-cta transition-colors hover:bg-ui-box hover:text-ui-ink focus-visible:outline-2 focus-visible:outline-ui-cta"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          ) : (
            <>
              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-bold text-ui-ink"
                  >
                    {t.auth.nameLabel}
                  </label>
                  <div className="relative mt-1.5 flex items-center">
                    <User
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 h-4 w-4 text-ui-cta"
                    />
                    <input
                      id="auth-name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.auth.namePlaceholder}
                      className="w-full rounded-xl border border-ui-card-border bg-ui-footer py-2.5 pl-10 pr-4 text-sm font-medium text-ui-ink outline-none transition focus:border-ui-cta focus:bg-white focus:ring-2 focus:ring-ui-cta/15"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-bold text-ui-ink"
                >
                  {t.auth.emailLabel}
                </label>
                <div className="relative mt-1.5 flex items-center">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 h-4 w-4 text-ui-cta"
                  />
                  <input
                    id="auth-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.auth.emailPlaceholder}
                    className="w-full rounded-xl border border-ui-card-border bg-ui-footer py-2.5 pl-10 pr-4 text-sm font-medium text-ui-ink outline-none transition focus:border-ui-cta focus:bg-white focus:ring-2 focus:ring-ui-cta/15"
                  />
                </div>
              </div>

              {mode !== 'forgot' && (
                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-bold text-ui-ink"
                  >
                    {t.auth.passwordLabel}
                  </label>
                  <div className="relative mt-1.5 flex items-center">
                    <Lock
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 h-4 w-4 text-ui-cta"
                    />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      autoComplete={
                        mode === 'signin' ? 'current-password' : 'new-password'
                      }
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t.auth.passwordPlaceholder}
                      className="w-full rounded-xl border border-ui-card-border bg-ui-footer py-2.5 pl-10 pr-11 text-sm font-medium text-ui-ink outline-none transition focus:border-ui-cta focus:bg-white focus:ring-2 focus:ring-ui-cta/15"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? t.auth.hidePassword : t.auth.showPassword
                      }
                      title={
                        showPassword ? t.auth.hidePassword : t.auth.showPassword
                      }
                      className="absolute right-2 rounded-lg p-1.5 text-ui-cta transition-colors hover:bg-ui-box hover:text-ui-ink focus-visible:outline-2 focus-visible:outline-ui-cta"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {mode === 'signin' && (
                    <div className="mt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => switchMode('forgot')}
                        className="text-xs font-semibold text-[#6B4F3A] underline underline-offset-2 transition-colors hover:text-[#D95D39]"
                      >
                        {t.auth.forgotPasswordLink}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {errorText && (
            <p
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700"
            >
              {errorText}
            </p>
          )}

          {infoText && (
            <p
              role="status"
              className="rounded-xl border border-ui-badge-border bg-ui-badge-bg px-3.5 py-2.5 text-xs font-semibold text-ui-badge-text"
            >
              {infoText}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="slp-hc-primary w-full rounded-xl bg-ui-cta px-4 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-ui-cta-hover disabled:opacity-60"
          >
            {isSubmitting
              ? t.auth.submitting
              : isPasswordRecovery
                ? t.auth.newPasswordSubmit
                : mode === 'forgot'
                  ? t.auth.resetSubmitButton
                  : mode === 'signin'
                    ? t.auth.submitSignIn
                    : t.auth.submitSignUp}
          </button>

          {mode === 'forgot' && !isPasswordRecovery && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className="text-xs font-bold text-[#6B4F3A] underline-offset-2 hover:text-[#D95D39] hover:underline"
              >
                {t.auth.backToSignIn}
              </button>
            </div>
          )}
        </form>

        <div className="mt-4 flex items-center justify-center gap-1.5 rounded-xl border border-ui-badge-border bg-ui-badge-bg px-3 py-2 text-[11px] font-medium text-ui-badge-text">
          <ShieldCheck
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-ui-affiliate"
          />
          <span>
            {isSupabaseEnabled
              ? t.auth.modeBadgeSupabase
              : t.auth.modeBadgeLocal}
          </span>
        </div>
      </div>
    </div>
  )
}
