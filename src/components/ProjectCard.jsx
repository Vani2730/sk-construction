import { Building2 } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
export default function ProjectCard({ p, onOpen }) {
  const { t } = useLang()
  return (<button className="card pcard" onClick={() => onOpen(p)}>
    <div className="ph">{p.image ? <img src={p.image} alt="" loading="lazy" /> : <Building2 size={40} />}
      {p.demo && <span className="badge">{t('proj.demo')}</span>}</div>
    <div className="cbody"><h3>{t('proj.titles.' + p.id)}</h3><small>{t('proj.' + p.category)}</small></div>
  </button>)
}
