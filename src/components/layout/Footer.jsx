const Footer = () => {
  return (
    <footer className="border-t border-gray-100 dark:border-gray-900 mt-auto">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <span className="text-xs text-gray-400 dark:text-gray-600 font-body">
          © {new Date().getFullYear()} Threwair Dashboard
        </span>
        <span className="text-xs text-gray-400 dark:text-gray-600 font-body">
          Data via WeatherAPI
        </span>
      </div>
    </footer>
  )
}

export default Footer
