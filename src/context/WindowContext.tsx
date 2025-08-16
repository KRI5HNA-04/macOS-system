"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { desktopFileSystem } from "@/lib/desktopFileSystem";

export interface WindowState {
  id: string;
  type:
    | "portfolio"
    | "services"
    | "contact"
    | "admin"
    | "terminal"
    | "folder"
    | "document"
    | "view-options"
    | "about-system";
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size?: { width: number; height: number };
  itemId?: string; // For folder/document windows to know which item they represent
}

interface WindowContextType {
  windows: WindowState[];
  maxZIndex: number;
  openWindow: (type: WindowState["type"], itemId?: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (
    id: string,
    position: { x: number; y: number }
  ) => void;
  updateWindowSize: (
    id: string,
    size: { width: number; height: number }
  ) => void;
}

const WindowContext = createContext<WindowContextType | undefined>(undefined);

export function WindowProvider({ children }: { children: React.ReactNode }) {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [maxZIndex, setMaxZIndex] = useState(1000);

  const getWindowTitle = (type: WindowState["type"], itemId?: string) => {
    if (itemId) {
      const item = desktopFileSystem.getItem(itemId);
      if (item) {
        return item.label;
      }
    }

    switch (type) {
      case "portfolio":
        return "Portfolio";
      case "services":
        return "Services";
      case "contact":
        return "Contact";
      case "admin":
        return "Admin Panel";
      case "terminal":
        return "Terminal";
      case "folder":
        return "New Folder";
      case "document":
        return "New Document";
      case "view-options":
        return "View Options";
      case "about-system":
        return "About This Mac";
      default:
        return "Window";
    }
  };

  const openWindow = useCallback(
    (type: WindowState["type"], itemId?: string) => {
      // Check if window of this type and itemId is already open
      const existingWindow = windows.find(
        (w) => w.type === type && w.isOpen && w.itemId === itemId
      );
      if (existingWindow) {
        // Focus existing window
        const newZIndex = maxZIndex + 1;
        setMaxZIndex(newZIndex);

        setWindows((prev) =>
          prev.map((w) =>
            w.id === existingWindow.id
              ? { ...w, zIndex: newZIndex, isMinimized: false }
              : w
          )
        );
        return;
      }

      const newZIndex = maxZIndex + 1;
      setMaxZIndex(newZIndex);

      const getDefaultSize = (windowType: WindowState["type"]) => {
        switch (windowType) {
          case "about-system":
            return { width: 500, height: 400 };
          case "folder":
          case "document":
            return { width: 600, height: 500 };
          case "view-options":
            return { width: 400, height: 300 };
          default:
            return { width: 600, height: 400 };
        }
      };

      const newWindow: WindowState = {
        id: `${type}-${Date.now()}`,
        type,
        title: getWindowTitle(type, itemId),
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        zIndex: newZIndex,
        position: { x: 0, y: 0 }, // Will be set by the useDraggable hook
        size: getDefaultSize(type),
        itemId,
      };

      setWindows((prev) => [...prev, newWindow]);
    },
    [windows, maxZIndex]
  );

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: !w.isMinimized } : w))
    );
  }, []);

  const maximizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
  }, []);

  const focusWindow = useCallback(
    (id: string) => {
      const newZIndex = maxZIndex + 1;
      setMaxZIndex(newZIndex);

      setWindows((prev) =>
        prev.map((w) =>
          w.id === id ? { ...w, zIndex: newZIndex, isMinimized: false } : w
        )
      );
    },
    [maxZIndex]
  );

  const updateWindowPosition = useCallback(
    (id: string, position: { x: number; y: number }) => {
      setWindows((prev) =>
        prev.map((w) => (w.id === id ? { ...w, position } : w))
      );
    },
    []
  );

  const updateWindowSize = useCallback(
    (id: string, size: { width: number; height: number }) => {
      setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, size } : w)));
    },
    []
  );

  return (
    <WindowContext.Provider
      value={{
        windows,
        maxZIndex,
        openWindow,
        closeWindow,
        minimizeWindow,
        maximizeWindow,
        focusWindow,
        updateWindowPosition,
        updateWindowSize,
      }}
    >
      {children}
    </WindowContext.Provider>
  );
}

export function useWindow() {
  const context = useContext(WindowContext);
  if (context === undefined) {
    throw new Error("useWindow must be used within a WindowProvider");
  }
  return context;
}
