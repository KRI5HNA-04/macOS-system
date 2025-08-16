"use client";

import { useState, useEffect, useRef } from "react";
import { Folder, Settings, Mail, FileText, Trash2 } from "lucide-react";
import { useWindow } from "@/context/WindowContext";
import { EditableLabel } from "./EditableLabel";
import { desktopFileSystem, type DesktopItem } from "@/lib/desktopFileSystem";

interface DesktopIconProps {
  item: DesktopItem;
  isEditing: boolean;
  onStartEdit: () => void;
  onStopEdit: () => void;
  onRename: (newName: string) => void;
  onDelete: () => void;
  onOpen: () => void;
}

function DesktopIcon({
  item,
  isEditing,
  onStartEdit,
  onStopEdit,
  onRename,
  onDelete,
  onOpen,
}: DesktopIconProps) {
  const [clickCount, setClickCount] = useState(0);
  const [clickTimer, setClickTimer] = useState<NodeJS.Timeout | null>(null);
  const [showContextMenu, setShowContextMenu] = useState(false);
  const [contextMenuPos, setContextMenuPos] = useState({ x: 0, y: 0 });
  const iconRef = useRef<HTMLDivElement>(null);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    setClickCount((prev) => prev + 1);

    if (clickTimer) {
      clearTimeout(clickTimer);
    }

    const timer = setTimeout(() => {
      if (clickCount + 1 >= 2) {
        // Double click - open item
        onOpen();
      }
      setClickCount(0);
    }, 300);

    setClickTimer(timer);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (item.type !== "static") {
      setContextMenuPos({ x: e.clientX, y: e.clientY });
      setShowContextMenu(true);
    }
  };

  const handleRename = (newName: string) => {
    onRename(newName);
    onStopEdit();
  };

  const handleRenameCancel = () => {
    onStopEdit();
  };

  // Close context menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setShowContextMenu(false);
    if (showContextMenu) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [showContextMenu]);

  const getIcon = () => {
    const iconClass = "w-12 h-12";
    switch (item.type) {
      case "folder":
        return <Folder className={`${iconClass} text-yellow-400`} />;
      case "document":
        return <FileText className={`${iconClass} text-blue-300`} />;
      case "static":
        if (item.label === "Portfolio")
          return <Folder className={`${iconClass} text-blue-400`} />;
        if (item.label === "Services")
          return <Settings className={`${iconClass} text-gray-400`} />;
        if (item.label === "Contact")
          return <Mail className={`${iconClass} text-green-400`} />;
        return <Folder className={`${iconClass} text-blue-400`} />;
      default:
        return <Folder className={`${iconClass} text-blue-400`} />;
    }
  };

  return (
    <div className="relative">
      <div
        ref={iconRef}
        className="flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer select-none group w-20"
        onClick={handleClick}
        onContextMenu={handleContextMenu}
      >
        <div className="text-5xl mb-1 group-hover:scale-110 transition-transform">
          {getIcon()}
        </div>

        <EditableLabel
          initialValue={item.label}
          onSave={handleRename}
          onCancel={handleRenameCancel}
          isEditing={isEditing}
          className="truncate w-full text-center"
        />
      </div>

      {/* Context Menu */}
      {showContextMenu && item.type !== "static" && (
        <div
          className="fixed glass rounded-lg py-2 min-w-32 z-[9999] border border-white/20"
          style={{
            left: contextMenuPos.x,
            top: contextMenuPos.y,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="w-full px-3 py-1 text-left text-white text-sm hover:bg-white/10 transition-colors flex items-center gap-2"
            onClick={() => {
              onStartEdit();
              setShowContextMenu(false);
            }}
          >
            <FileText size={14} />
            Rename
          </button>
          <button
            className="w-full px-3 py-1 text-left text-red-400 text-sm hover:bg-white/10 transition-colors flex items-center gap-2"
            onClick={() => {
              onDelete();
              setShowContextMenu(false);
            }}
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export function DesktopIcons() {
  const { openWindow } = useWindow();
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [newItemId, setNewItemId] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Static icons that are always present
  const staticItems: DesktopItem[] = [
    {
      id: "portfolio",
      label: "Portfolio",
      type: "static",
      created: new Date(),
      modified: new Date(),
    },
    {
      id: "services",
      label: "Services",
      type: "static",
      created: new Date(),
      modified: new Date(),
    },
    {
      id: "contact",
      label: "Contact",
      type: "static",
      created: new Date(),
      modified: new Date(),
    },
  ];

  useEffect(() => {
    // Subscribe to file system changes and force re-render
    const unsubscribe = desktopFileSystem.subscribe(() => {
      setRefreshTrigger((prev) => prev + 1);
    });
    return unsubscribe;
  }, []);

  // Listen for context menu actions to add new items
  useEffect(() => {
    const handleAddFolder = () => {
      const newItem = desktopFileSystem.createItem("folder");
      setNewItemId(newItem.id);
      setEditingItemId(newItem.id);
    };

    const handleAddDocument = () => {
      const newItem = desktopFileSystem.createItem("document");
      setNewItemId(newItem.id);
      setEditingItemId(newItem.id);
    };

    window.addEventListener("addFolder", handleAddFolder);
    window.addEventListener("addDocument", handleAddDocument);

    return () => {
      window.removeEventListener("addFolder", handleAddFolder);
      window.removeEventListener("addDocument", handleAddDocument);
    };
  }, []);

  // Auto-edit new items
  useEffect(() => {
    if (newItemId && newItemId === editingItemId) {
      const timer = setTimeout(() => {
        setNewItemId(null);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [newItemId, editingItemId]);

  const handleRename = (itemId: string, newName: string) => {
    const success = desktopFileSystem.renameItem(itemId, newName);
    if (!success) {
      alert("A file or folder with that name already exists.");
    }
  };

  const handleDelete = (itemId: string) => {
    console.log("Attempting to delete item:", itemId);
    if (confirm("Are you sure you want to delete this item?")) {
      console.log("Confirmed deletion, calling deleteItem");
      const result = desktopFileSystem.deleteItem(itemId);
      console.log("Delete result:", result);
    }
  };

  const handleOpen = (item: DesktopItem) => {
    if (item.type === "static") {
      // Handle static items
      switch (item.id) {
        case "portfolio":
          openWindow("portfolio");
          break;
        case "services":
          openWindow("services");
          break;
        case "contact":
          openWindow("contact");
          break;
      }
    } else {
      // Handle dynamic items - open in folder/document window
      if (item.type === "folder") {
        openWindow("folder", item.id);
      } else {
        openWindow("document", item.id);
      }
    }
  };

  // Combine static items with dynamic items
  const dynamicItems = desktopFileSystem.getItemsByParent();
  const allItems = [...staticItems, ...dynamicItems];

  return (
    <div className="absolute top-20 left-4 space-y-4">
      {allItems.map((item) => (
        <DesktopIcon
          key={item.id}
          item={item}
          isEditing={editingItemId === item.id}
          onStartEdit={() => setEditingItemId(item.id)}
          onStopEdit={() => setEditingItemId(null)}
          onRename={(newName) => handleRename(item.id, newName)}
          onDelete={() => handleDelete(item.id)}
          onOpen={() => handleOpen(item)}
        />
      ))}
    </div>
  );
}
