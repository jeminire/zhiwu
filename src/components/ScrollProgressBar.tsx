import { useEffect, useState } from 'react'

const ScrollProgressBar = () => {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-[#F0F0F0]">
      <div 
        className="h-full transition-all duration-150 ease-out rounded-r-full"
        style={{ 
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #FFC0CB, #87CEEB, #98FB98)'
        }}
      />
    </div>
  )
}

export default ScrollProgressBar
