import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Language } from '../data/clinicData';

interface RestriaButtonProps {
  label: string;
  lang: Language;
  variant?: 'lime' | 'petrol' | 'outline' | 'outline-light';
  href?: string;
  onClick?: () => void;
  external?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function RestriaButton({
  label,
  lang,
  variant = 'lime',
  href,
  onClick,
  external = false,
  className = '',
  size = 'md',
}: RestriaButtonProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const sizeStyles = {
    sm: 'h-9 ps-4 pe-1.5 text-xs gap-2.5',
    md: 'h-11 ps-5 pe-1.5 text-sm gap-3',
    lg: 'h-12 ps-6 pe-1.5 text-sm gap-3.5',
  }[size];

  const circleSize = {
    sm: 'h-6.5 w-6.5',
    md: 'h-8 w-8',
    lg: 'h-9 w-9',
  }[size];

  const variantStyles = {
    lime: 'bg-[#c6f432] text-[#0b2a33] hover:bg-[#d4f75f]',
    petrol: 'bg-[#0e4a51] text-white hover:bg-[#0f5c63]',
    outline:
      'border border-[#d5dddb] bg-white text-[#0b2a33] hover:border-[#0e4a51] hover:bg-[#eef7f6]',
    'outline-light':
      'border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:border-[#c6f432]/70 hover:bg-white/20',
  }[variant];

  const circleVariant = {
    lime: 'bg-[#0b2a33] text-[#c6f432]',
    petrol: 'bg-[#c6f432] text-[#0b2a33]',
    outline: 'bg-[#0e4a51] text-[#c6f432]',
    'outline-light': 'bg-[#c6f432] text-[#0b2a33]',
  }[variant];

  const sharedClasses = `group inline-flex shrink-0 items-center justify-between rounded-full font-bold whitespace-nowrap transition-all duration-200 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c6f432] ${sizeStyles} ${variantStyles} ${className}`;

  const inner = (
    <>
      <span>{label}</span>
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105 ${circleSize} ${circleVariant}`}
        aria-hidden="true"
      >
        <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={sharedClasses}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={`${sharedClasses} cursor-pointer`}>
      {inner}
    </button>
  );
}
