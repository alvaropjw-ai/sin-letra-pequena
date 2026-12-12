import { useCallback, useEffect, useRef, useState } from 'react'
import type { Language } from '../i18n'

export type SpeechStatus = 'idle' | 'speaking' | 'paused'

const LANG_CONFIG: Record<
  Language,
  { bcp47: string; preferredPrefixes: string[] }
> = {
  es: {
    bcp47: 'es-CO',
    preferredPrefixes: ['es-co', 'es-es', 'es-419', 'es'],
  },
  en: {
    bcp47: 'en-US',
    preferredPrefixes: ['en-us', 'en-gb', 'en'],
  },
  pt: {
    bcp47: 'pt-BR',
    preferredPrefixes: ['pt-br', 'pt-pt', 'pt'],
  },
}

function pickVoiceForLanguage(
  voices: SpeechSynthesisVoice[],
  language: Language,
): SpeechSynthesisVoice | undefined {
  if (voices.length === 0) return undefined
  const { preferredPrefixes } = LANG_CONFIG[language]

  for (const prefix of preferredPrefixes) {
    const exactOrPrefix = voices.find((voice) =>
      voice.lang.toLowerCase().startsWith(prefix),
    )
    if (exactOrPrefix) return exactOrPrefix
  }

  return undefined
}

export interface UseSpeechReaderResult {
  isSupported: boolean
  status: SpeechStatus
  speakSections: (chunks: string[]) => void
  pause: () => void
  resume: () => void
  stop: () => void
}

export function useSpeechReader(language: Language): UseSpeechReaderResult {
  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'

  const [status, setStatus] = useState<SpeechStatus>('idle')
  const [prevLanguage, setPrevLanguage] = useState<Language>(language)
  const sessionIdRef = useRef<number>(0)
  const voicesRef = useRef<SpeechSynthesisVoice[]>([])

  if (language !== prevLanguage) {
    setPrevLanguage(language)
    setStatus('idle')
  }

  useEffect(() => {
    if (!isSupported) return

    const synth = window.speechSynthesis
    const syncVoices = () => {
      voicesRef.current = synth.getVoices()
    }

    syncVoices()
    synth.addEventListener?.('voiceschanged', syncVoices)

    return () => {
      synth.removeEventListener?.('voiceschanged', syncVoices)
    }
  }, [isSupported])

  useEffect(() => {
    return () => {
      sessionIdRef.current += 1
      if (isSupported) {
        window.speechSynthesis.cancel()
      }
    }
  }, [isSupported, language])

  const stop = useCallback(() => {
    sessionIdRef.current += 1
    if (isSupported) {
      window.speechSynthesis.cancel()
    }
    setStatus('idle')
  }, [isSupported])

  const pause = useCallback(() => {
    if (!isSupported) return
    window.speechSynthesis.pause()
    setStatus('paused')
  }, [isSupported])

  const resume = useCallback(() => {
    if (!isSupported) return
    window.speechSynthesis.resume()
    setStatus('speaking')
  }, [isSupported])

  const speakSections = useCallback(
    (chunks: string[]) => {
      if (!isSupported) return

      const cleanChunks = chunks
        .map((chunk) => chunk.trim())
        .filter((chunk) => chunk.length > 0)

      if (cleanChunks.length === 0) return

      const synth = window.speechSynthesis
      sessionIdRef.current += 1
      const currentSession = sessionIdRef.current

      synth.cancel()
      setStatus('speaking')

      const targetBcp47 = LANG_CONFIG[language].bcp47
      const availableVoices =
        voicesRef.current.length > 0 ? voicesRef.current : synth.getVoices()
      const selectedVoice = pickVoiceForLanguage(availableVoices, language)

      const speakAt = (index: number) => {
        if (sessionIdRef.current !== currentSession) return
        if (index >= cleanChunks.length) {
          setStatus('idle')
          return
        }

        const utterance = new SpeechSynthesisUtterance(cleanChunks[index])
        utterance.lang = targetBcp47
        if (selectedVoice) {
          utterance.voice = selectedVoice
        }
        utterance.rate = 1

        utterance.onend = () => {
          if (sessionIdRef.current === currentSession) {
            speakAt(index + 1)
          }
        }

        utterance.onerror = () => {
          if (sessionIdRef.current === currentSession) {
            setStatus('idle')
          }
        }

        synth.speak(utterance)
      }

      speakAt(0)
    },
    [isSupported, language],
  )

  return {
    isSupported,
    status,
    speakSections,
    pause,
    resume,
    stop,
  }
}
