"use client";

import { useEffect, useRef } from "react";
import { FolderPlus, FileText, Settings, RefreshCw } from "lucide-react";
import { useWindow } from "@/context/WindowContext";

interface ContextMenuProps {
  position: { x: number; y: number };
  onClose: () => void;
}

export function ContextMenu({ position, onClose }: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const { openWindow } = useWindow();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  const menuItems = [
    {
      icon: <FolderPlus size={16} />,
      label: "New Folder",
      action: () => {
        // Dispatch custom event to add folder to desktop
        window.dispatchEvent(new CustomEvent("addFolder"));
        onClose();
      },
    },
    {
      icon: <FileText size={16} />,
      label: "New Document",
      action: () => {
        // Dispatch custom event to add document to desktop
        window.dispatchEvent(new CustomEvent("addDocument"));
        onClose();
      },
    },
    { separator: true },
    {
      icon: <Settings size={16} />,
      label: "View Options",
      action: () => {
        openWindow("view-options");
        onClose();
      },
    },
    {
      icon: <RefreshCw size={16} />,
      label: "Refresh",
      action: () => {
        // Refresh the desktop
        window.location.reload();
        onClose();
      },
    },
  ];

  // Adjust position if menu would go off screen
  const adjustedPosition = {
    x:
      typeof window !== "undefined"
        ? Math.min(position.x, window.innerWidth - 200)
        : position.x,
    y:
      typeof window !== "undefined"
        ? Math.min(position.y, window.innerHeight - 150)
        : position.y,
  };

  return (
    <div
      ref={menuRef}
      className="fixed glass rounded-lg py-2 min-w-48 z-[9999] border border-white/20"
      style={{
        left: adjustedPosition.x,
        top: adjustedPosition.y,
      }}
    >
      {menuItems.map((item, index) =>
        item.separator ? (
          <div key={index} className="h-px bg-white/10 my-1 mx-2" />
        ) : (
          <button
            key={index}
            onClick={item.action}
            className="w-full flex items-center space-x-3 px-4 py-2 text-white hover:bg-white/10 transition-colors text-left"
          >
            <span className="text-gray-300">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        )
      )}
    </div>
  );
}
