import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  onClick?: () => void
  type?: 'button' | 'submit'
  className?: string
  download?: boolean
  target?: string
  rel?: string
}

const variantStyles = {
  primary:
    'relative overflow-hidden border border-white/[0.1] bg-[#161616] text-white hover:border-cyan-500/35 hover:shadow-[0_0_24px_rgba(34,211,238,0.12)] hover:-translate-y-px',
  secondary:
    'bg-transparent text-[#a3a3a3] border border-white/[0.12] hover:border-white/25 hover:bg-white/[0.04] hover:text-white',
  ghost: 'text-[#a3a3a3] hover:text-white hover:bg-white/[0.04]',
}

export function Button({
  children,
  href,
  variant = 'primary',
  onClick,
  type = 'button',
  className = '',
  download,
  target,
  rel,
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 font-mono text-xs uppercase tracking-[0.1em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/40'

  const combined = `${baseStyles} ${variantStyles[variant]} ${className}`

  const gradientOverlay =
    variant === 'primary' ? (
      <span
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
    ) : null

  if (href) {
    return (
      <a
        href={href}
        className={`group ${combined}`}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
      >
        {gradientOverlay}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </a>
    )
  }

  return (
    <button type={type} className={`group ${combined}`} onClick={onClick}>
      {gradientOverlay}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
}
