import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import en from '../locales/en.json'
import ta from '../locales/ta.json'
import { COMPANY } from '../data/config'
const dict = { en, ta }
const Ctx = createContext()
export const useLang = () => useContext(Ctx)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')
  useEffect(() => { localStorage.setItem('lang', lang); document.documentElement.lang = lang }, [lang])
  // t('hero.title') -> string / array / object for the active language
  const t = useCallback((path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), dict[lang]) ?? path, [lang])
  // wa.me link with URL-encoded message; fields = [[waKey, value], ...]
  const waLink = useCallback((fields = [], number = COMPANY.wa1) => {
    const lines = fields.filter(([, v]) => v).map(([k, v]) => `${t('wa.' + k)}: ${v}`)
    const text = [t('wa.hello'), '', ...lines, '', t('wa.please')].join('\n')
    return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
  }, [t])
  return <Ctx.Provider value={{ lang, setLang, t, waLink }}>{children}</Ctx.Provider>
}
