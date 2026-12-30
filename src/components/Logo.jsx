import { Link } from 'react-router-dom'

const base = `${import.meta.env.BASE_URL}brand/`

export default function Logo({ light = false, stacked = false }) {
  const suffix = light ? '-light' : ''
  const mark = `${base}skanova-mark${suffix}.png`

  return (
    <Link to="/" className={`brand ${light ? 'brand-light' : ''} ${stacked ? 'brand-stacked' : ''}`} aria-label="SKANOVA home">
      {stacked ? (
        <img className="brand-lockup" src={`${base}skanova-logo-stacked.png`} alt="SKANOVA" width="625" height="500" />
      ) : (
        <>
          <span className="brand-mark" style={{ '--brand-mask': `url(${mark})` }}>
            <img src={mark} alt="" width="294" height="334" />
          </span>
          <img className="brand-word" src={`${base}skanova-wordmark${suffix}.png`} alt="SKANOVA" width="625" height="120" />
        </>
      )}
    </Link>
  )
}
