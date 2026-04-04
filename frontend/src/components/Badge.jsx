import clsx from 'clsx';

const variants = {
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-rose-100 text-rose-700',
  neutral: 'bg-slate-100 text-slate-700'
};

export default function Badge({ children, variant = 'neutral' }) {
  return (
    <span className={clsx('inline-flex items-center rounded-full px-3 py-1 text-xs font-medium', variants[variant])}>
      {children}
    </span>
  );
}
