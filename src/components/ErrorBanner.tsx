interface ErrorBannerProps {
  error: string | null;
  onDismiss?: () => void;
}

export function ErrorBanner({ error, onDismiss }: ErrorBannerProps) {
  if (!error) return null;

  return (
    <div className="flex items-center gap-3 px-8 py-4 bg-error-light/10 dark:bg-error-dark/10 border-b border-error-light/20 dark:border-error-dark/20 text-error-light dark:text-error-dark animate-slide-down">
      <span className="text-lg">⚠️</span>
      <span className="flex-1 text-[0.9375rem] font-medium">{error}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-xl p-1 rounded-md opacity-70 transition-all duration-200 hover:bg-black/5 dark:hover:bg-white/5 hover:opacity-100"
        >
          ✕
        </button>
      )}
    </div>
  );
}
