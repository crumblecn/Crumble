export default function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <span className={`eyebrow ${light ? 'border-white/[0.15] bg-white/10 text-cream' : ''}`}>{eyebrow}</span>
      ) : null}
      <h2 className={`mt-5 font-serif text-4xl leading-tight sm:text-5xl ${light ? 'text-cream' : 'text-truffle'}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 max-w-xl text-base leading-7 sm:text-lg ${light ? 'text-cream/80' : 'text-mocha'}`}>
          {description}
        </p>
      ) : null}
    </div>
  )
}
