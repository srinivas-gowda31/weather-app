/**
 * Error message with optional retry
 */

export default function ErrorMessage({ message, onRetry, className = '' }) {
  return (
    <div
      className={`
        rounded-2xl bg-red-500/15 backdrop-blur-sm border border-red-400/30 text-red-100
        px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3
        ${className}
      `}
    >
      <p className="text-sm">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-sm font-medium transition-colors border border-white/20"
        >
          Retry
        </button>
      )}
    </div>
  );
}
