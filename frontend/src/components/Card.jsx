import clsx from 'clsx';

export default function Card({ className, children }) {
  return (
    <div className={clsx('rounded-2xl bg-white shadow-soft border border-slate-100', className)}>
      {children}
    </div>
  );
}
