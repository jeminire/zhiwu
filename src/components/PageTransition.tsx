import { useOutlet } from 'react-router-dom'

export default function PageTransition() {
  const outlet = useOutlet()
  
  return (
    <div className="min-h-screen">
      {outlet}
    </div>
  )
}