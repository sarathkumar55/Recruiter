export default function PageHero({ eyebrow, title, text, image, children }) {
  return (
    <section className={`page-hero ${image ? 'page-hero-photo' : ''}`}>
      {image ? <img className="page-hero-bg" src={image} alt="" /> : null}
      <div className="container page-hero-copy">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {text ? <p className="lead">{text}</p> : null}
        {children}
      </div>
    </section>
  )
}
