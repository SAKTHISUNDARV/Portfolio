import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:      'primary' | 'secondary' | 'outline' | 'ghost';
  size?:         'sm' | 'md' | 'hero';
  icon?:         React.ReactNode;
  iconPosition?: 'left' | 'right';
  href?:         string;
  download?:     string | boolean;
  target?:       string;
  rel?:          string;
  fullWidth?:    boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant      = 'primary',
  size         = 'md',
  icon,
  iconPosition = 'left',
  href,
  download,
  target,
  rel,
  fullWidth    = false,
  className    = '',
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-xl ' +
    'transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5420C9] focus-visible:ring-offset-2 ' +
    'disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap';

  /* 
   * "hero" size = exactly 50 px tall, px-6, 0.9375 rem text
   * "md"        = 44 px tall via py, good for nav / footer
   * "sm"        = compact nav / badge use
   */
  const sizes: Record<string, string> = {
    sm:   'h-9  text-xs    px-4   gap-1.5',
    md:   'h-11 text-sm    px-5   gap-2',
    hero: 'h-[50px] text-[0.9375rem] px-7 gap-2.5',
  };

  const variants: Record<string, string> = {
    primary:
      'bg-[#6425D5] text-white ' +
      'hover:bg-[#521cb5] ' +
      'shadow-button hover:shadow-button-hover ' +
      'hover:-translate-y-[2px] hover:scale-[1.02] active:translate-y-0 active:scale-[0.98]',
    secondary:
      'bg-white text-[#111128] ' +
      'border border-[#E9DFFF] ' +
      'hover:border-[#6425D5] hover:text-[#6425D5] hover:bg-[#F3EDFF] ' +
      'shadow-xs hover:-translate-y-[2px] hover:scale-[1.02] active:translate-y-0 active:scale-[0.98]',
    outline:
      'bg-transparent text-[#111128] ' +
      'border border-[#E9DFFF] ' +
      'hover:border-[#6425D5] hover:text-[#6425D5] hover:bg-[#F3EDFF]/50 hover:scale-[1.02] active:scale-[0.98]',
    ghost:
      'bg-transparent text-[#77758F] ' +
      'hover:text-[#111128] hover:bg-[#F3EDFF]/50 active:scale-[0.98]',
  };

  const cls =
    `${base} ${sizes[size] ?? sizes.md} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`.trim();

  const content = (
    <>
      {icon && iconPosition === 'left'  && <span className="shrink-0 flex items-center">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0 flex items-center">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={target === '_blank' ? `noopener noreferrer${rel ? ' ' + rel : ''}` : rel}
        className={cls}
        onClick={(e) => {
          if (props.onClick) {
            props.onClick(e as unknown as React.MouseEvent<HTMLButtonElement>);
          }
        }}
        aria-label={props['aria-label']}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={cls} {...props}>
      {content}
    </button>
  );
};
