"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDraggable } from "@/hooks/useDraggable";
import { useResizable } from "@/hooks/useResizable";
import { useWindow, type WindowState } from "@/context/WindowContext";

interface WindowProps {
  window: WindowState;
  children: React.ReactNode;
}

export function Window({ window, children }: WindowProps) {
  const {
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    updateWindowPosition,
    updateWindowSize,
  } = useWindow();
  const { position, handleMouseDown } = useDraggable(window.position);
  const { size, handleResizeStart } = useResizable(
    window.size || { width: 600, height: 400 }
  );

  // Update window position in context when dragged
  useEffect(() => {
    updateWindowPosition(window.id, position);
  }, [position, window.id, updateWindowPosition]);

  // Update window size in context when resized
  useEffect(() => {
    if (updateWindowSize) {
      updateWindowSize(window.id, size);
    }
  }, [size, window.id, updateWindowSize]);

  if (!window.isOpen || window.isMinimized) return null;

  const windowStyle = window.isMaximized
    ? {
        top: 40, // Account for menu bar
        left: 0,
        width: "100vw",
        height: "calc(100vh - 40px)",
      }
    : {
        top: position.y,
        left: position.x,
        width: size.width,
        height: size.height,
      };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed glass window-shadow rounded-lg overflow-hidden"
        style={{
          ...windowStyle,
          zIndex: window.zIndex,
        }}
        onClick={() => focusWindow(window.id)}
      >
        {/* Title Bar */}
        <div
          className="flex items-center justify-between h-8 bg-gray-200/20 border-b border-white/10 px-3 cursor-move"
          onMouseDown={!window.isMaximized ? handleMouseDown : undefined}
        >
          {/* Traffic Lights */}
          <div className="flex items-center space-x-2">
            <button
              className="traffic-light close"
              onClick={(e) => {
                e.stopPropagation();
                closeWindow(window.id);
              }}
              title="Close"
            />
            <button
              className="traffic-light minimize"
              onClick={(e) => {
                e.stopPropagation();
                minimizeWindow(window.id);
              }}
              title="Minimize"
            />
            <button
              className="traffic-light maximize"
              onClick={(e) => {
                e.stopPropagation();
                maximizeWindow(window.id);
              }}
              title="Maximize"
            />
          </div>

          {/* Window Title */}
          <div className="text-white text-sm font-medium flex-1 text-center">
            {window.title}
          </div>

          {/* Spacer for symmetry */}
          <div className="w-16" />
        </div>

        {/* Window Content */}
        <div className="h-full bg-white/5 backdrop-blur-sm overflow-auto">
          {children}
        </div>

        {/* Resize Handles */}
        {!window.isMaximized && (
          <>
            {/* Corner handles */}
            <div
              className="absolute bottom-0 right-0 w-4 h-4 cursor-nw-resize bg-transparent hover:bg-white/20 transition-colors"
              onMouseDown={(e) => handleResizeStart(e, "bottom-right")}
            />
            <div
              className="absolute bottom-0 left-0 w-4 h-4 cursor-ne-resize bg-transparent hover:bg-white/20 transition-colors"
              onMouseDown={(e) => handleResizeStart(e, "bottom-left")}
            />
            <div
              className="absolute top-8 right-0 w-4 h-4 cursor-sw-resize bg-transparent hover:bg-white/20 transition-colors"
              onMouseDown={(e) => handleResizeStart(e, "top-right")}
            />
            <div
              className="absolute top-8 left-0 w-4 h-4 cursor-se-resize bg-transparent hover:bg-white/20 transition-colors"
              onMouseDown={(e) => handleResizeStart(e, "top-left")}
            />

            {/* Edge handles */}
            <div
              className="absolute bottom-0 left-4 right-4 h-2 cursor-n-resize bg-transparent hover:bg-white/20 transition-colors"
              onMouseDown={(e) => handleResizeStart(e, "bottom")}
            />
            <div
              className="absolute top-8 left-4 right-4 h-2 cursor-n-resize bg-transparent hover:bg-white/20 transition-colors"
              onMouseDown={(e) => handleResizeStart(e, "top")}
            />
            <div
              className="absolute top-10 bottom-2 right-0 w-2 cursor-e-resize bg-transparent hover:bg-white/20 transition-colors"
              onMouseDown={(e) => handleResizeStart(e, "right")}
            />
            <div
              className="absolute top-10 bottom-2 left-0 w-2 cursor-e-resize bg-transparent hover:bg-white/20 transition-colors"
              onMouseDown={(e) => handleResizeStart(e, "left")}
            />
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
