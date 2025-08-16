"use client"

import { useState, useCallback, useRef, useEffect } from 'react'

interface Position {
  x: number
  y: number
}

interface DragState {
  isDragging: boolean
  dragStart: Position
  elementStart: Position
}

export function useDraggable(initialPosition: Position = { x: 0, y: 0 }) {
  const [position, setPosition] = useState<Position>(initialPosition)
  const [isDragging, setIsDragging] = useState(false)
  const dragState = useRef<DragState>({
    isDragging: false,
    dragStart: { x: 0, y: 0 },
    elementStart: { x: 0, y: 0 }
  })

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    
    dragState.current = {
      isDragging: true,
      dragStart: { x: e.clientX, y: e.clientY },
      elementStart: { x: position.x, y: position.y }
    }
    setIsDragging(true)
  }, [position])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!dragState.current.isDragging) return

    const deltaX = e.clientX - dragState.current.dragStart.x
    const deltaY = e.clientY - dragState.current.dragStart.y

    const newX = dragState.current.elementStart.x + deltaX
    const newY = dragState.current.elementStart.y + deltaY

    // Constrain to viewport bounds
    const maxX = typeof window !== 'undefined' ? window.innerWidth - 400 : newX // assuming min window width
    const maxY = typeof window !== 'undefined' ? window.innerHeight - 300 : newY // assuming min window height
    
    setPosition({
      x: Math.max(0, Math.min(newX, maxX)),
      y: Math.max(40, Math.min(newY, maxY)) // 40px for menu bar
    })
  }, [])

  const handleMouseUp = useCallback(() => {
    dragState.current.isDragging = false
    setIsDragging(false)
  }, [])

  useEffect(() => {
    const handleMouseMoveEvent = (e: MouseEvent) => handleMouseMove(e)
    const handleMouseUpEvent = () => handleMouseUp()

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMoveEvent)
      document.addEventListener('mouseup', handleMouseUpEvent)
      document.body.style.userSelect = 'none'
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMoveEvent)
        document.removeEventListener('mouseup', handleMouseUpEvent)
        document.body.style.userSelect = 'auto'
      }
    }
  }, [handleMouseMove, handleMouseUp, isDragging])

  // Center window on first mount
  useEffect(() => {
    if (initialPosition.x === 0 && initialPosition.y === 0 && typeof window !== 'undefined') {
      setPosition({
        x: Math.max(0, (window.innerWidth - 600) / 2),
        y: Math.max(40, (window.innerHeight - 400) / 2)
      })
    }
  }, [initialPosition])

  return {
    position,
    handleMouseDown,
    isDragging
  }
}
