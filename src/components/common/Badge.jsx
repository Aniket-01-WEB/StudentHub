const badgeStyles = {
  primary: 'badge-primary',
  accent: 'badge-accent',
  warning: 'badge-warning',
  danger: 'badge-danger',
  success: 'badge-success',
  neutral: 'badge bg-surface-100 text-surface-600 dark:bg-surface-700 dark:text-surface-300',
};

export default function Badge({ children, variant = 'primary', icon: Icon, className = '' }) {
  return (
    <span className={`${badgeStyles[variant]} ${className}`}>
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
}
