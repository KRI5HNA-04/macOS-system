"use client"

import { useState, useCallback, useRef, useEffect } from 'react'

interface Size {
  width: number
  height: number
}

interface ResizeState {
  isResizing: boolean
  resizeDirection: string
  startSize: Size
  startPosition: { x: number; y: number }
}

export function useResizable(initialSize?: Size) {
  const [size, setSize] = useState<Size>(initialSize || { width: 600, height: 400 })
  const [isResizing, setIsResizing] = useState(false)
  const resizeState = useRef<ResizeState>({
    isResizing: false,
    resizeDirection: '',
    startSize: { width: 0, height: 0 },
    startPosition: { x: 0, y: 0 }
  })

  const handleResizeStart = useCallback((e: React.MouseEvent, direction: string) => {
    e.preventDefault()
    e.stopPropagation()
    
    resizeState.current = {
      isResizing: true,
      resizeDirection: direction,
      startSize: { ...size },
      startPosition: { x: e.clientX, y: e.clientY }
    }
    setIsResizing(true)
  }, [size])

  const handleResizeMove = useCallback((e: MouseEvent) => {
    if (!resizeState.current.isResizing) return

    const deltaX = e.clientX - resizeState.current.startPosition.x
    const deltaY = e.clientY - resizeState.current.startPosition.y
    
    let newWidth = resizeState.current.startSize.width
    let newHeight = resizeState.current.startSize.height

    const direction = resizeState.current.resizeDirection

    if (direction.includes('right')) {
      newWidth = Math.max(300, resizeState.current.startSize.width + deltaX)
    }
    if (direction.includes('left')) {
      newWidth = Math.max(300, resizeState.current.startSize.width - deltaX)
    }
    if (direction.includes('bottom')) {
      newHeight = Math.max(200, resizeState.current.startSize.height + deltaY)
    }
    if (direction.includes('top')) {
      newHeight = Math.max(200, resizeState.current.startSize.height - deltaY)
    }

    // Constrain to viewport
    const maxWidth = typeof window !== 'undefined' ? window.innerWidth - 100 : newWidth
    const maxHeight = typeof window !== 'undefined' ? window.innerHeight - 100 : newHeight

    setSize({
      width: Math.min(newWidth, maxWidth),
      height: Math.min(newHeight, maxHeight)
    })
  }, [])

  const handleResizeEnd = useCallback(() => {
    resizeState.current.isResizing = false
    setIsResizing(false)
  }, [])

  useEffect(() => {
    const handleResizeMoveEvent = (e: MouseEvent) => handleResizeMove(e)
    const handleResizeEndEvent = () => handleResizeEnd()

    if (isResizing) {
      document.addEventListener('mousemove', handleResizeMoveEvent)
      document.addEventListener('mouseup', handleResizeEndEvent)
      document.body.style.cursor = 'nw-resize'
      document.body.style.userSelect = 'none'
      
      return () => {
        document.removeEventListener('mousemove', handleResizeMoveEvent)
        document.removeEventListener('mouseup', handleResizeEndEvent)
        document.body.style.cursor = 'default'
        document.body.style.userSelect = 'auto'
      }
    }
  }, [handleResizeMove, handleResizeEnd, isResizing])

  return {
    size,
    handleResizeStart,
    isResizing
  }
}
