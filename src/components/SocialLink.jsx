import { useState } from 'react'

export default function SocialLink({
  href,
  label,
  iconSrc,
  light = false,
  className = '',
  textClassName = '',
  iconClassName = '',
}) {
  const [iconMissing, setIconMissing] = useState(false)

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3 transition-all duration-300 hover:scale-[1.03] ${
        light ? 'text-cream/80 hover:text-cream' : 'text-truffle hover:text-cacao'
      } ${className}`}
    >
      {!iconMissing ? (
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          onError={() => setIconMissing(true)}
          className={`h-7 w-7 object-contain transition duration-300 group-hover:opacity-85 sm:h-8 sm:w-8 ${iconClassName}`}
        />
      ) : null}
      <span className={`text-sm font-semibold ${textClassName}`}>{label}</span>
    </a>
  )
}
