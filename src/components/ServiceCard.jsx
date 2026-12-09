import { Building2 } from 'lucide-react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { useLang } from '../context/LanguageContext'

export default function ServiceCard({ id, image }) {
  const { t, waLink } = useLang()
  const [title, desc] = t('s.' + id)

  return (
    <article className="card">
      <div className="ph">
        {image ? (
          <img src={image} alt={title} loading="lazy" />
        ) : (
          <Building2 size={40} />
        )}
      </div>

      <div className="cbody">
        <h3>{title}</h3>
        <p>{desc}</p>

        <a
          className="btn btn-sm"
          target="_blank"
          rel="noreferrer"
          href={waLink([['svc', title]])}
        >
          <FontAwesomeIcon icon={faWhatsapp} size="lg" />
          {t('enq')}
        </a>
      </div>
    </article>
  )
}