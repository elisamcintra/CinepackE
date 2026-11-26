export default function Spinner({ className = 'h-8 w-8', label = 'Carregando' }) {
  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-block animate-spin rounded-full border-[3px] border-cine-surface-2 border-t-bm-cereja ${className}`}
    />
  );
}
