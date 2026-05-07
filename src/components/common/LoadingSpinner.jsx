const LoadingSpinner = ({ size = 'md', label = 'Loading...' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }

  return (
    <div className="flex flex-col items-center justify-center gap-3" role="status" aria-label={label}>
      <div
        className={`${sizes[size]} rounded-full border-2 border-gray-200 dark:border-gray-800 border-t-gray-900 dark:border-t-white animate-spin`}
      />
      {label && (
        <span className="text-xs text-gray-400 dark:text-gray-500 font-mono tracking-widest uppercase">
          {label}
        </span>
      )}
    </div>
  )
}

export default LoadingSpinner
