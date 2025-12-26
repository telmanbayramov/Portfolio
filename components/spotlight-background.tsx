"use client"

import { useEffect, useRef } from "react"

export function SpotlightBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const { clientX, clientY } = e
      containerRef.current.style.setProperty("--mouse-x", `${clientX}px`)
      containerRef.current.style.setProperty("--mouse-y", `${clientY}px`)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-30 pointer-events-none bg-spotlight transition-opacity duration-300"
    />
  )
}
