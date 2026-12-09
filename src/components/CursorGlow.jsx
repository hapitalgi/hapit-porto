import { useEffect, useState } from 'react'

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      className="fixed pointer-events-none z-[99] w-[300px] h-[300px] rounded-full opacity-[0.08] bg-blue-500 blur-[100px]"
      style={{
        left: position.x - 150,
        top: position.y - 150,
        transition: 'left 0.3s ease, top 0.3s ease',
      }}
    />
  )
}
