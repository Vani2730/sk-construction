import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { useLang } from '../context/LanguageContext'
import { RATES } from '../data/config'

const inr = n => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0
}).format(n)

export default function CostCalculator() {
  const { t, waLink } = useLang()

  const [f, setF] = useState({
    type: 'residential',
    area: '',
    quality: 'standard',
    floors: ''
  })

  const [err, setErr] = useState({})
  const [res, setRes] = useState(null)

  const set = k => e => setF({ ...f, [k]: e.target.value })

  const calc = e => {
    e.preventDefault()

    const area = Number(f.area)
    const fl = f.floors === '' ? 1 : Number(f.floors)
    const er = {}

    if (!(area > 0)) er.area = t('calc.errArea')

    if (f.floors !== '' && !(Number.isInteger(fl) && fl >= 1 && fl <= 10)) {
      er.floors = t('calc.errFl')
    }

    setErr(er)

    if (Object.keys(er).length) return setRes(null)

    const rate = RATES[f.type][f.quality]
    const built = area * fl

    setRes({
      rate,
      built,
      total: rate ? rate * built : null,
      ...f,
      floorsN: fl
    })
  }

  const typeL = t(res?.type === 'commercial' ? 'calc.com' : 'calc.res')
  const qL = res && t('calc.' + res.quality)

  const msg = res && [
    ['type', typeL],
    ['area', `${res.built} sq.ft`],
    ['qual', qL],
    ['floors', res.floorsN],
    ['est', res.total ? inr(res.total) : t('calc.notSet')]
  ]

  return (
    <div className="calc">
      <form onSubmit={calc} noValidate>
        <label>
          {t('calc.type')}
          <select value={f.type} onChange={set('type')}>
            <option value="residential">{t('calc.res')}</option>
            <option value="commercial">{t('calc.com')}</option>
          </select>
        </label>

        <label>
          {t('calc.area')}
          <input
            type="number"
            inputMode="decimal"
            min="1"
            placeholder={t('calc.areaPh')}
            value={f.area}
            onChange={set('area')}
          />
          {err.area && <em>{err.area}</em>}
        </label>

        <label>
          {t('calc.q')}
          <select value={f.quality} onChange={set('quality')}>
            {['basic', 'standard', 'premium'].map(q => (
              <option key={q} value={q}>
                {t('calc.' + q)}
              </option>
            ))}
          </select>
        </label>

        <label>
          {t('calc.fl')}
          <input
            type="number"
            min="1"
            max="10"
            placeholder={t('calc.flPh')}
            value={f.floors}
            onChange={set('floors')}
          />
          {err.floors && <em>{err.floors}</em>}
        </label>

        <button className="btn" type="submit">
          {t('calc.go')}
        </button>
      </form>

      <div className="result">
        {res ? (
          <>
            <h3>{t('calc.result')}</h3>

            <table>
              <tbody>
                <tr>
                  <td>{t('calc.type')}</td>
                  <td>{typeL}</td>
                </tr>
                <tr>
                  <td>{t('calc.q')}</td>
                  <td>{qL}</td>
                </tr>
                <tr>
                  <td>{t('calc.built')}</td>
                  <td>{res.built.toLocaleString('en-IN')} sq.ft</td>
                </tr>
                <tr>
                  <td>{t('calc.rate')}</td>
                  <td>{res.rate ? inr(res.rate) : '—'}</td>
                </tr>
                <tr className="tot">
                  <td>{t('calc.total')}</td>
                  <td>{res.total ? inr(res.total) : '—'}</td>
                </tr>
              </tbody>
            </table>

            {!res.total && <p className="note">{t('calc.notSet')}</p>}

            <p className="note">{t('calc.confirm')}</p>

            <a
              className="btn wa"
              target="_blank"
              rel="noreferrer"
              href={waLink(msg)}
            >
              <FontAwesomeIcon icon={faWhatsapp} size="lg" />
              {t('calc.quote')}
            </a>
          </>
        ) : (
          <p className="muted">{t('calc.h')}</p>
        )}

        <p className="disc">{t('calc.disc')}</p>
      </div>
    </div>
  )
}