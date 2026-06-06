import { User } from 'lucide-react';

export default function Avatar({ src, name, size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-base',
    xl: 'w-20 h-20 text-xl',
    '2xl': 'w-28 h-28 text-2xl',
  };

  const initials = name
    ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '';

  if (src) {
    return (
      <img
        src={src}
        alt={name || 'Avatar'}
        className={`${sizes[size]} rounded-full object-cover ring-2 ring-white dark:ring-surface-800 ${className}`}
      />
    );
  }

  return (
    <div className={`${sizes[size]} rounded-full gradient-bg flex items-center justify-center text-white font-semibold ring-2 ring-white dark:ring-surface-800 ${className}`}>
      {initials || <User className="w-1/2 h-1/2" />}
    </div>
  );
}
