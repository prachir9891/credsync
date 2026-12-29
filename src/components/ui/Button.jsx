import { Link } from 'react-router-dom';

const variantClasses = {
  primary:
    'bg-brand-emerald text-white hover:bg-brand-emeraldHover shadow-sm hover:shadow-md border border-transparent',
  secondary:
    'bg-brand-deep text-white hover:bg-brand-deepHover shadow-sm hover:shadow-md border border-transparent',
  coral:
    'bg-brand-coral text-white hover:bg-brand-coralHover shadow-sm hover:shadow-md border border-transparent',
  outline:
    'bg-white text-brand-deep border border-brand-border hover:border-brand-emerald hover:bg-brand-emeraldSoft/50',
  ghost:
    'bg-transparent text-brand-deep hover:bg-brand-surfaceAlt border border-transparent',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-5 py-2.5 text-sm font-semibold rounded-xl',
  lg: 'px-6 py-3.5 text-base font-semibold rounded-xl',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 ease-out active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-emerald focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';
  const classes = `${base} ${variantClasses[variant] || variantClasses.primary} ${
    sizeClasses[size] || sizeClasses.md
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  );
}
