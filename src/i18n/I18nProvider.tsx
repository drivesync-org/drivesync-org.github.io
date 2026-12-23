import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext, type Translate } from './context'
import { detectLocale, STORAGE_KEY } from './locale'
import { translations, type Locale, type TranslationKey } from './translations'

const metadata = {
  app: ['DriveSync — Sincronização de arquivos na nuvem para Linux', 'Mantenha seus arquivos sincronizados com a nuvem no Linux. Aplicativo livre e de código aberto, com várias contas, escolha de pastas e arquivos sob demanda.'],
  'getting-started': ['Primeiros passos — DriveSync', 'Da instalação à primeira sincronização: configure o DriveSync passo a passo.'],
  download: ['Download — DriveSync', 'Conheça as opções de instalação do DriveSync e suas integrações com o desktop Linux.'],
  integrations: ['Integrações — DriveSync', 'Conheça as integrações do DriveSync com o desktop.'],
  references: ['Referências — DriveSync', 'Referências técnicas e bibliográficas do DriveSync.'],
  development: ['Desenvolvedores — DriveSync', 'Conheça o projeto DriveSync, contribua com código e desenvolva integrações.'],
  donations: ['Doações — DriveSync', 'Conheça as formas de apoiar o desenvolvimento e a manutenção do DriveSync.'],
  privacy: ['Política de privacidade — DriveSync', 'Saiba como o site e o aplicativo DriveSync utilizam seus dados e as permissões das contas conectadas.'],
  terms: ['Termos de Serviço — DriveSync', 'Leia as condições de uso, limitações e licença de código aberto do DriveSync.'],
} as const

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale)
  const t = useCallback<Translate>((key, variables) => {
    const message = translations[locale][key as TranslationKey] ?? key
    return variables ? Object.entries(variables).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, String(value)), message) : message
  }, [locale])
  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try { window.localStorage.setItem(STORAGE_KEY, next) } catch { /* The in-memory preference still applies without storage. */ }
  }, [])
  useEffect(() => {
    const path = window.location.pathname.slice(import.meta.env.BASE_URL.length)
    const key = path.startsWith('primeiros-passos/') ? 'getting-started' : path.startsWith('download/') ? 'download' : path.startsWith('integracoes/') ? 'integrations' : path.startsWith('referencias/') ? 'references' : path.startsWith('desenvolvimento/') ? 'development' : path.startsWith('doacoes/') ? 'donations' : path.startsWith('privacidade/') ? 'privacy' : path.startsWith('termos/') ? 'terms' : 'app'
    const [title, description] = metadata[key]
    document.documentElement.lang = locale
    document.title = t(title)
    for (const [selector, content] of [
      ['meta[name="description"]', t(description)],
      ['meta[property="og:title"]', t(title)],
      ['meta[property="og:description"]', t(description)],
      ['meta[property="og:locale"]', locale === 'pt-BR' ? 'pt_BR' : 'en_US'],
    ]) {
      document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content)
    }
  }, [locale, t])
  const value = useMemo(() => ({ locale, numberLocale: locale, setLocale, t }), [locale, setLocale, t])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
