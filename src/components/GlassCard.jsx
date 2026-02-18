/**
 * Glassmorphism card with frosted blur and soft border
 */

export default function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`
        rounded-3xl glass-card p-6 sm:p-8
        ${hover ? 'glass-card-hover' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
}
