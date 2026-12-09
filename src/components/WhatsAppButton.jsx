import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { useLang } from '../context/LanguageContext'
import { COMPANY } from '../data/config'

export default function WhatsAppButton() {
  const { t, waLink } = useLang()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const f = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <>
      {showTop && (
        <button
          className="totop"
          aria-label={t('top')}
          title={t('top')}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp />
        </button>
      )}

      <div className="wa-float">
        <a
          className="wa-alt"
          href={waLink([], COMPANY.wa2)}
          target="_blank"
          rel="noreferrer"
        >
          {t('alt')}
        </a>

        <a
          className="wa-main"
          href={waLink()}
          target="_blank"
          rel="noreferrer"
          aria-label={t('chat')}
          title={t('chat')}
        >
          <FontAwesomeIcon icon={faWhatsapp} size="2x" />
          <span className="tip">{t('chat')}</span>
        </a>
      </div>
    </>
  )
}