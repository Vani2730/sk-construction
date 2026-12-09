import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { COMPANY as C } from '../data/config'
import { NAV } from './Navbar'

export default function Footer() {
  const { t } = useLang()
  const tel = n => `tel:${n.replace(/\s/g, '')}`

  return (
    <footer className="footer">
      <div className="container fgrid">

        <div>
          <img
            className="flogo"
            src="/images/logo.jpeg"
            alt="SK Construction"
          />
          <p>{t('foot')}</p>
        </div>

        <div>
          <h4>{t('links')}</h4>
          {NAV.map(([to, k]) => (
            <Link key={to} to={to}>
              {t('nav.' + k)}
            </Link>
          ))}
        </div>

        <div>
          <h4>{t('nav.contact')}</h4>

          <a href={tel(C.phone1)}>
            <Phone size={14} /> {C.phone1}
          </a>

          <a href={tel(C.phone2)}>
            <Phone size={14} /> {C.phone2}
          </a>

          <a href={`mailto:${C.email}`}>
            <Mail size={14} /> {C.email}
          </a>

          <a href={C.maps} target="_blank" rel="noreferrer">
            <MapPin size={14} /> {C.address}
          </a>
        </div>

      </div>

      <div className="copy">
        © {new Date().getFullYear()} {C.name}. {t('rights')}
      </div>
    </footer>
  )
}