import Header from './Header'
import Footer from './Footer'

// Uses children prop pattern for reusable layout
const LayoutWrapper = ({ children, className = '' }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black">
      <Header />
      <main className={`flex-1 max-w-6xl mx-auto w-full px-6 py-10 ${className}`}>
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default LayoutWrapper
