import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import ScrollProgressBar from '../ScrollProgressBar'
import PageTransition from '../PageTransition'

const navItems = [
  { path: '/', label: '首页' },
  { path: '/about', label: '关于' },
  { path: '/work', label: '作品集' },
  { path: '/notes', label: '学习' },
  { path: '/log', label: '日志' },
]

export default function Layout() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen">
      {/* 反主流手绘质感背景 */}
      <div className="crayon-bg">
        {/* 水彩天空渐变 */}
        <div className="watercolor-sky" />
        
        {/* 水彩草地渐变 */}
        <div className="watercolor-grass" />
        
        {/* 有机形状装饰 */}
        <div className="organic-shape shape-1" />
        <div className="organic-shape shape-2" />
        <div className="organic-shape shape-3" />
        <div className="organic-shape shape-4" />
        <div className="organic-shape shape-5" />
        
        {/* 手绘线条装饰 */}
        <div className="hand-drawn-line line-1" />
        <div className="hand-drawn-line line-2" />
        <div className="hand-drawn-line line-3" />
        
        {/* 手绘圆圈装饰 */}
        <div className="hand-drawn-circle circle-1" />
        <div className="hand-drawn-circle circle-2" />
        <div className="hand-drawn-circle circle-3" />
        
        {/* 柔和光晕 */}
        <div className="soft-glow" />
        
        {/* 底部柔光 */}
        <div className="bottom-glow" />
        
        {/* 纸张纹理 */}
        <div className="paper-texture" />
        
        {/* 水彩晕染纹理 */}
        <div className="watercolor-blur" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md">
        <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full macaron-pink flex items-center justify-center text-white font-bold text-lg handwritten">
              Z
            </div>
            <span className="text-xl font-bold text-[#5D4E4E] handwritten">知吾</span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`
                    px-5 py-2.5 rounded-full text-base font-medium handwritten
                    transition-all duration-200
                    ${location.pathname === item.path
                      ? 'bg-[#FFC0CB]/30 text-[#DB7093]'
                      : 'text-[#5D4E4E]/70 hover:bg-[#FFC0CB]/20 hover:text-[#5D4E4E]'
                    }
                  `}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6 text-[#5D4E4E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-lg">
            <ul className="max-w-6xl mx-auto px-6 py-4 space-y-1">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className={`
                      block px-4 py-2.5 rounded-xl text-sm font-medium handwritten
                      transition-colors duration-150
                      ${location.pathname === item.path
                        ? 'bg-[#FFC0CB]/30 text-[#DB7093]'
                        : 'text-[#5D4E4E]/70 hover:bg-[#FFC0CB]/20'
                      }
                    `}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <ScrollProgressBar />

      {/* Main Content */}
      <main className="pt-20 content-layer">
        <PageTransition />
      </main>

      {/* Footer */}
      <footer className="py-8 text-center">
        <p className="text-sm text-[#5D4E4E]/50 handwritten">
          {new Date().getFullYear()} 知吾 · 清新手绘风格
        </p>
      </footer>

      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#5D4E4E] hover:bg-[#FFC0CB]/30 transition-all z-50"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  )
}