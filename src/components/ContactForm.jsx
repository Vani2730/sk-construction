import { useState } from 'react'
import { Instagram } from 'lucide-react'
import { useLang } from '../context/LanguageContext'

export default function ContactForm() {
  const { t, waLink } = useLang()
  const [f, setF] = useState({ name: '', phone: '', loc: '', type: 'residential', area: '', msg: '' })
  const [err, setErr] = useState({})
  const [ok, setOk] = useState(false)

  const set = k => e => setF({ ...f, [k]: e.target.value })

  const submit = e => {
    e.preventDefault()
    const er = {}

    if (!f.name.trim()) er.name = t('contact.errName')
    if (!/^(\+91)?[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, ''))) er.phone = t('contact.errPh')

    setErr(er)
    setOk(false)
    if (Object.keys(er).length) return

    const url = waLink([
      ['name', f.name],
      ['phone', f.phone],
      ['loc', f.loc],
      ['svc', t('calc.' + (f.type === 'commercial' ? 'com' : 'res'))],
      ['area', f.area && `${f.area} sq.ft`],
      ['msg', f.msg]
    ])

    setOk(true)
    window.open(url, '_blank', 'noopener')
  }

  return (
    <form className="cform" onSubmit={submit} noValidate>
      <h3>{t('contact.fh')}</h3>

      <label>{t('contact.name')}
        <input placeholder={t('contact.namePh')} value={f.name} onChange={set('name')} />
        {err.name && <em>{err.name}</em>}
      </label>

      <label>{t('contact.ph')}
        <input type="tel" placeholder={t('contact.phPh')} value={f.phone} onChange={set('phone')} />
        {err.phone && <em>{err.phone}</em>}
      </label>

      <label>{t('contact.loc')}
        <input placeholder={t('contact.locPh')} value={f.loc} onChange={set('loc')} />
      </label>

      <label>{t('contact.type')}
        <select value={f.type} onChange={set('type')}>
          <option value="residential">{t('calc.res')}</option>
          <option value="commercial">{t('calc.com')}</option>
        </select>
      </label>

      <label>{t('contact.area')}
        <input type="number" min="1" placeholder={t('calc.areaPh')} value={f.area} onChange={set('area')} />
      </label>

      <label>{t('contact.msg')}
        <textarea rows="4" placeholder={t('contact.msgPh')} value={f.msg} onChange={set('msg')} />
      </label>

      <button className="btn" type="submit">{t('contact.send')}</button>

      {ok && <p className="okmsg">{t('contact.ok')}</p>}

      <a
        href="https://www.instagram.com/sk_construction_pollachi/"
        target="_blank"
        rel="noreferrer"
        className="btn"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}
      >
        <Instagram size={18} />
        Follow us on Instagram
      </a>
    </form>
  )
}