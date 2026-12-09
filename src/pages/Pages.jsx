import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  ClipboardList,
  Building,
  PhoneCall
} from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { useLang } from '../context/LanguageContext'
import { COMPANY as C } from '../data/config'
import { SERVICES } from '../data/services'
import { PROJECTS } from '../data/projects'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import CostCalculator from '../components/CostCalculator'
import ContactForm from '../components/ContactForm'

const Head = ({ children }) => (
  <div className="pagehead">
    <div className="container">
      <h1>{children}</h1>
    </div>
  </div>
)

const Grid = ({ items }) => <div className="grid">{items}</div>

const tel = n => `tel:${n.replace(/\s/g, '')}`

function Gallery({ limit }) {
  const { t } = useLang()
  const [cat, setCat] = useState('all')
  const [sel, setSel] = useState(null)

  let list = PROJECTS.filter(
    p => cat === 'all' || p.category === cat
  )

  if (limit) list = list.slice(0, limit)

  return (
    <>
      {!limit && (
        <div className="filters">
          {['all', 'residential', 'commercial'].map(c => (
            <button
              key={c}
              className={cat === c ? 'on' : ''}
              onClick={() => setCat(c)}
            >
              {t('proj.' + c)}
            </button>
          ))}
        </div>
      )}

      <Grid
        items={list.map(p => (
          <ProjectCard
            key={p.id}
            p={p}
            onOpen={setSel}
          />
        ))}
      />

      {sel && (
        <div className="modal" onClick={() => setSel(null)}>
          <div
            className="mbox"
            onClick={e => e.stopPropagation()}
          >
            <div className="ph big">
              {sel.image ? (
                <img src={sel.image} alt="" />
              ) : (
                <Building size={60} />
              )}
            </div>

            <h3>{t('proj.titles.' + sel.id)}</h3>
            <p>{t('proj.desc')}</p>

            {sel.demo && (
              <p className="badge inline">{t('proj.demo')}</p>
            )}

            {sel.location && (
              <p>{t('proj.loc')}: {sel.location}</p>
            )}

            <button
              className="btn btn-sm"
              onClick={() => setSel(null)}
            >
              {t('proj.close')}
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export function Home() {
  const { t, waLink } = useLang()

  const icons = [
    ShieldCheck,
    ClipboardList,
    Building,
    PhoneCall
  ]

  const locations = [
    'Pollachi',
    'Udumalpet',
    'Palladam',
    'Coimbatore'
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>{t('hero.title')}</h1>
          <p>{t('hero.sub')}</p>

          <div className="btns">
            <Link className="btn" to="/services">
              {t('hero.b1')}
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="sec">
        <div className="container narrow">
          <h2>{t('aboutPrev.h')}</h2>
          <p>{t('aboutPrev.p')}</p>

          <Link className="btn btn-sm" to="/about">
            {t('learn')}
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="sec grey">
        <div className="container">
          <h2>{t('viewServices')}</h2>

          <Grid
            items={SERVICES.map(s => (
              <ServiceCard key={s.id} {...s} />
            ))}
          />
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="sec">
        <div className="container">
          <h2>{t('areas.title')}</h2>

          <p className="center">
            {t('areas.subtitle')}
          </p>

          <div className="grid4">
            {locations.map(place => (
              <div className="why" key={place}>
                <MapPin size={32} />
                <h3>{place}</h3>
                <p>{t('areas.desc')}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="sec">
        <div className="container">
          <h2>{t('why.h')}</h2>

          <div className="grid4">
            {t('why.i').map(([h, p], i) => {
              const I = icons[i]

              return (
                <div className="why" key={h}>
                  <I size={32} />
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="cta">
        <div className="container center">
          <h2>{t('cta.h')}</h2>
          <p>{t('cta.p')}</p>

          <a
            className="btn btn-white"
            target="_blank"
            rel="noreferrer"
            href={waLink()}
          >
            <FontAwesomeIcon icon={faWhatsapp} />
            {t('nav.enquire')}
          </a>
        </div>
      </section>
    </>
  )
}

export function About() {
  const { t } = useLang()

  return (
    <>
      <Head>{t('about.h')}</Head>

      <section className="sec">
        <div className="container narrow">
          <p>{t('about.intro')}</p>

          {[
            ['aH', 'a'],
            ['mH', 'm'],
            ['vH', 'v'],
            ['qH', 'q']
          ].map(([h, p]) => (
            <div key={h}>
              <h2>{t('about.' + h)}</h2>
              <p>{t('about.' + p)}</p>
            </div>
          ))}

          <h2>{t('about.cH')}</h2>

          <ul className="ticks">
            {t('about.c').map(x => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export function Services() {
  const { t } = useLang()

  return (
    <>
      <Head>{t('nav.services')}</Head>

      <section className="sec">
        <div className="container">
          <Grid
            items={SERVICES.map(s => (
              <ServiceCard key={s.id} {...s} />
            ))}
          />
        </div>
      </section>
    </>
  )
}

export function Projects() {
  const { t } = useLang()

  return (
    <>
      <Head>{t('proj.h')}</Head>

      <section className="sec">
        <div className="container">
          <Gallery />
        </div>
      </section>
    </>
  )
}

export function Calculator() {
  const { t } = useLang()

  return (
    <>
      <Head>{t('calc.h')}</Head>

      <section className="sec">
        <div className="container">
          <CostCalculator />
        </div>
      </section>
    </>
  )
}

export function Contact() {
  const { t, waLink } = useLang()

  return (
    <>
      <Head>{t('contact.h')}</Head>

      <section className="sec">
        <div className="container cgrid">

          <div className="cinfo">
            <h2>{C.name}</h2>

            <p>
              <Phone size={16} />
              <b>{t('contact.phone')}:</b>
              <a href={tel(C.phone1)}>{C.phone1}</a>
            </p>

            <p>
              <Phone size={16} />
              <b>{t('contact.alt')}:</b>
              <a href={tel(C.phone2)}>{C.phone2}</a>
            </p>

            <p>
              <Mail size={16} />
              <b>{t('contact.email')}:</b>
              <a href={`mailto:${C.email}`}>{C.email}</a>
            </p>

            <p>
              <MapPin size={16} />
              <b>{t('contact.addr')}:</b>
              {C.address}
            </p>

            <div className="btns">
              <a
                className="btn btn-sm"
                href={C.maps}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={16} />
                {t('contact.map')}
              </a>

              <a
                className="btn btn-sm wa"
                href={waLink()}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faWhatsapp} />
                {t('contact.wa')}
              </a>
            </div>
          </div>

          <ContactForm />

        </div>
      </section>
    </>
  )
}