import React, { createContext, useContext, useState, useCallback } from 'react'
import en from '../locales/en'
import fr from '../locales/fr'

const locales = { en, fr }

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('sidi_lang') || 'fr')

  const switchLang = useCallback((l) => {
    setLang(l)
    localStorage.setItem('sidi_lang', l)
  }, [])

  const t = useCallback((key) => {
    const keys = key.split('.')
    let val = locales[lang]
    for (const k of keys) {
      if (val == null) return key
      val = val[k]
    }
    return val ?? key
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, switchLang, t, translations: locales[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
