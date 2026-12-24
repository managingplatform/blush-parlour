import type { AnchorHTMLAttributes, ButtonHTMLAttributes, Ref } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  ref?: Ref<HTMLButtonElement>
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  variant?: ButtonVariant
  size?: ButtonSize
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-action text-action-text hover:bg-action-hover disabled:hover:bg-action',
  secondary:
    'bg-action-secondary text-action-secondary-text hover:bg-action-secondary-hover disabled:hover:bg-action-secondary',
  outline:
    'border border-ink-accent bg-transparent text-ink-accent hover:bg-surface-alt disabled:hover:bg-transparent',
  ghost:
    'bg-transparent text-ink hover:bg-surface-alt disabled:hover:bg-transparent',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-3.5 py-2 text-sm',
  md: 'min-h-11 px-5 py-2.5 text-sm sm:text-base',
  lg: 'min-h-12 px-6 py-3 text-base',
}

function getButtonClasses(variant: ButtonVariant, size: ButtonSize, className: string) {
  return `inline-flex items-center justify-center gap-2 rounded-control font-medium leading-label transition-[color,background-color,border-color,transform,opacity,background-position] duration-quick ease-brand active:scale-[0.98] motion-reduce:transform-none button-${variant} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`
}

function Button({
  children,
  className = '',
  disabled = false,
  ref,
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${getButtonClasses(variant, size, className)} disabled:cursor-not-allowed disabled:opacity-50`}
      disabled={disabled}
      ref={ref}
      type={type}
      {...props}
    >
      {children}
    </button>
  )
}

export function ButtonLink({
  className = '',
  size = 'md',
  variant = 'primary',
  ...props
}: ButtonLinkProps) {
  return <a className={getButtonClasses(variant, size, className)} {...props} />
}

export default Button
