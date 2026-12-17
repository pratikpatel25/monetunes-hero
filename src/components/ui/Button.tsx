import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'ghost' | 'brandOutline'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold rounded-sm ' +
  'transition-[background-color,border-color,color,transform] duration-150 ' +
  'active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-press',
  outline: 'border border-fg/20 text-fg hover:bg-surface-3 hover:border-fg/35',
  ghost: 'text-fg-muted hover:text-fg',
  brandOutline: 'border border-brand/40 bg-brand/5 text-brand hover:bg-brand/12 hover:border-brand/70',
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-3.5 text-[13px] xl:h-9',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-7 text-sm',
}

interface CommonProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }
type LinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

/** Renders a link when given an href, otherwise a button, with the same styling. */
export function Button(props: ButtonProps | LinkProps) {
  const { variant = 'primary', size = 'md', className = '', children, ...rest } = props
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (typeof rest.href === 'string') {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
