import { NavLink, Link } from 'react-router-dom'
import ThemeToggle from '../common/ThemeToggle'
import SearchBar from '../common/SearchBar'

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-900">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
          <div className="w-7 h-7 rounded-lg bg-gray-900 dark:bg-white flex items-center justify-center group-hover:scale-105 transition-transform">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" className="dark:stroke-black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
            </svg>
          </div>
          <span className="font-display text-lg text-gray-900 dark:text-white tracking-tight">ThrewAir</span>
        </Link>

        {/* Search — hidden on small screens */}
        <div className="flex-1 hidden md:flex justify-center max-w-sm mx-auto">
          <SearchBar compact />
        </div>

        {/* Nav links */}
        <nav className="flex items-center gap-1 ml-auto">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-1.5 rounded-full text-sm font-body transition-colors duration-150 ${
                isActive
                  ? 'bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white font-medium'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`
            }
          >
            Dashboard
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}

export default Header
