import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import type { ToolGuideContent } from '../i18n/types'

interface ToolHowToGuideProps {
  toolId: string
  guide: ToolGuideContent
}

const GUIDE_STORAGE_PREFIX = 'slp-tool-guide-open:'

function readInitialGuideOpen(toolId: string): boolean {
  if (typeof window === 'undefined') return true
  try {
    const stored = window.localStorage.getItem(`${GUIDE_STORAGE_PREFIX}${toolId}`)
    if (stored === 'false') return false
    if (stored === 'true') return true
  } catch {
    // Ignore storage access errors
  }
  return true
}

export function ToolHowToGuide({ toolId, guide }: ToolHowToGuideProps) {
  const [isOpen, setIsOpen] = useState<boolean>(() =>
    readInitialGuideOpen(toolId),
  )

  function handleToggle() {
    setIsOpen((prev) => {
      const next = !prev
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(
            `${GUIDE_STORAGE_PREFIX}${toolId}`,
            String(next),
          )
        } catch {
          // Ignore storage access errors
        }
      }
      return next
    })
  }

  const panelId = `how-to-guide-panel-${toolId}`

  return (
    <div className="slp-card overflow-hidden rounded-2xl border border-[#E6DDD0] bg-[#FAF6F0] shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-ui-badge-border bg-ui-badge-bg text-[#D95D39]"
          >
            <HelpCircle className="h-4 w-4" />
          </div>
          <h2 className="text-sm font-bold text-[#262420] sm:text-base">
            {guide.title}
          </h2>
        </div>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={handleToggle}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6DDD0] bg-ui-card px-3 py-1.5 text-xs font-semibold text-[#6B4F3A] transition-colors hover:border-[#6B4F3A] hover:bg-ui-box-alt"
        >
          <span>{isOpen ? guide.hideLabel : guide.showLabel}</span>
          <ChevronDown
            aria-hidden="true"
            className={`h-3.5 w-3.5 transition-transform duration-300 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      <div
        id={panelId}
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid gap-3 border-t border-[#E6DDD0] px-5 py-4 sm:px-6 md:grid-cols-3">
            {guide.steps.map((step) => (
              <div
                key={step.badge}
                className="rounded-xl border border-[#E6DDD0] bg-ui-card p-4 shadow-2xs"
              >
                <span className="inline-flex items-center rounded-full border border-ui-badge-border bg-ui-badge-bg px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ui-badge-text">
                  {step.badge}
                </span>
                <h3 className="mt-2 text-xs font-bold text-ui-ink sm:text-sm">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ui-ink-muted sm:text-sm">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
