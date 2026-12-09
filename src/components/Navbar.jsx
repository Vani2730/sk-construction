import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { useLang } from '../context/LanguageContext'

export const NAV = [
  ['/', 'home'],
  ['/about', 'about'],
  ['/services', 'services'],
  ['/contact', 'contact']
]

export default function Navbar() {
  const { lang, setLang, t, waLink } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <div className="container nav-in">

        <Link
          to="/"
          className="brand"
          onClick={() => setOpen(false)}
        >
          <img src="/images/logo.jpeg" alt="SK Construction" />
        </Link>

        <nav className={open ? 'links open' : 'links'}>
          {NAV.map(([to, k]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setOpen(false)}
            >
              {t('nav.' + k)}
            </NavLink>
          ))}

          <a
            href="https://www.instagram.com/sk_construction_pollachi/"
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            Projects
          </a>
        </nav>

        <div className="nav-right">
          <div className="lang" role="group" aria-label="Language">
            <button
              className={lang === 'en' ? 'on' : ''}
              onClick={() => setLang('en')}
            >
              EN
            </button>

            <button
              className={lang === 'ta' ? 'on' : ''}
              onClick={() => setLang('ta')}
            >
              தமிழ்
            </button>
          </div>

          <a
            className="btn btn-sm hide-sm"
            href={waLink()}
            target="_blank"
            rel="noreferrer"
          >
            <FontAwesomeIcon icon={faWhatsapp} />
            {t('nav.enquire')}
          </a>

          <button
            className="burger"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

      </div>
    </header>
  )
}