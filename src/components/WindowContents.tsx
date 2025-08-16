"use client";

import { useState, useEffect } from "react";
import { Folder, Save, X, FileText, Plus } from "lucide-react";
import { desktopFileSystem, type DesktopItem } from "@/lib/desktopFileSystem";
import { useWindow } from "@/context/WindowContext";

interface FolderContentProps {
  itemId?: string;
}

export function FolderContent({ itemId }: FolderContentProps) {
  const { openWindow } = useWindow();
  const [folderItem, setFolderItem] = useState<DesktopItem | null>(null);
  const [children, setChildren] = useState<DesktopItem[]>([]);
  const [showNewItemMenu, setShowNewItemMenu] = useState(false);

  useEffect(() => {
    if (itemId) {
      const item = desktopFileSystem.getItem(itemId);
      setFolderItem(item || null);

      if (item) {
        const childItems = desktopFileSystem.getItemsByParent(itemId);
        setChildren(childItems);
      }
    }

    // Subscribe to file system changes
    const unsubscribe = desktopFileSystem.subscribe(() => {
      if (itemId) {
        const item = desktopFileSystem.getItem(itemId);
        setFolderItem(item || null);

        if (item) {
          const childItems = desktopFileSystem.getItemsByParent(itemId);
          setChildren(childItems);
        }
      }
    });

    return unsubscribe;
  }, [itemId]);

  const createNewFolder = () => {
    if (itemId) {
      desktopFileSystem.createItem("folder", itemId);
      setShowNewItemMenu(false);
    }
  };

  const createNewDocument = () => {
    if (itemId) {
      desktopFileSystem.createItem("document", itemId);
      setShowNewItemMenu(false);
    }
  };

  const openItem = (item: DesktopItem) => {
    if (item.type === "folder") {
      openWindow("folder", item.id);
    } else {
      openWindow("document", item.id);
    }
  };

  const deleteItem = (item: DesktopItem) => {
    if (confirm('Are you sure you want to delete "' + item.label + '"?')) {
      desktopFileSystem.deleteItem(item.id);
    }
  };

  if (!folderItem) {
    return (
      <div className="p-6 h-full bg-white/5 flex items-center justify-center">
        <p className="text-gray-400">Folder not found</p>
      </div>
    );
  }

  return (
    <div className="p-6 h-full bg-white/5">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Folder className="w-8 h-8 text-yellow-400" />
          <h2 className="text-xl font-semibold text-white">
            {folderItem.label}
          </h2>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowNewItemMenu(!showNewItemMenu)}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <Plus size={16} />
            <span>New</span>
          </button>

          {showNewItemMenu && (
            <div className="absolute right-0 top-full mt-2 bg-gray-800 border border-white/20 rounded-lg py-2 min-w-40 z-10">
              <button
                onClick={createNewFolder}
                className="w-full px-3 py-2 text-left text-white hover:bg-white/10 flex items-center gap-2"
              >
                <Folder size={16} />
                New Folder
              </button>
              <button
                onClick={createNewDocument}
                className="w-full px-3 py-2 text-left text-white hover:bg-white/10 flex items-center gap-2"
              >
                <FileText size={16} />
                New Document
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto">
        {children.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            <Folder className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>This folder is empty</p>
            <p className="text-sm">Use the New button to add items</p>
          </div>
        ) : (
          children.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors cursor-pointer group"
              onDoubleClick={() => openItem(item)}
            >
              <div className="flex items-center space-x-3">
                {item.type === "folder" ? (
                  <Folder className="w-6 h-6 text-yellow-400" />
                ) : (
                  <FileText className="w-6 h-6 text-blue-300" />
                )}
                <span className="text-white">{item.label}</span>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteItem(item);
                }}
                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 transition-opacity"
              >
                <X size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-white/10">
        <div className="text-sm text-gray-400">
          <p>
            Path:{" "}
            {itemId ? desktopFileSystem.getItemPath(itemId).join(" › ") : ""}
          </p>
          <p>Items: {children.length}</p>
        </div>
      </div>
    </div>
  );
}

interface DocumentContentProps {
  itemId?: string;
}

export function DocumentContent({ itemId }: DocumentContentProps) {
  const [documentItem, setDocumentItem] = useState<DesktopItem | null>(null);
  const [content, setContent] = useState("");
  const [isModified, setIsModified] = useState(false);

  useEffect(() => {
    if (itemId) {
      const item = desktopFileSystem.getItem(itemId);
      setDocumentItem(item || null);

      // Load content from localStorage
      const savedContent = localStorage.getItem(`document-content-${itemId}`);
      if (savedContent) {
        setContent(savedContent);
      }
    }
  }, [itemId]);

  const handleContentChange = (newContent: string) => {
    setContent(newContent);
    setIsModified(true);
  };

  const handleSave = () => {
    if (itemId) {
      localStorage.setItem(`document-content-${itemId}`, content);
      setIsModified(false);

      // Update modified time
      const item = desktopFileSystem.getItem(itemId);
      if (item) {
        item.modified = new Date();
      }
    }
  };

  if (!documentItem) {
    return (
      <div className="p-6 h-full bg-white/5 flex items-center justify-center">
        <p className="text-gray-400">Document not found</p>
      </div>
    );
  }

  return (
    <div className="p-6 h-full bg-white/5 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <FileText className="w-8 h-8 text-blue-300" />
          <h2 className="text-xl font-semibold text-white">
            {documentItem.label}
          </h2>
          {isModified && <span className="text-orange-400 text-sm">•</span>}
        </div>

        <button
          onClick={handleSave}
          disabled={!isModified}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
            isModified
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : "bg-gray-600 text-gray-400 cursor-not-allowed"
          }`}
        >
          <Save size={16} />
          <span>Save</span>
        </button>
      </div>

      <textarea
        value={content}
        onChange={(e) => handleContentChange(e.target.value)}
        className="flex-1 w-full p-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 resize-none"
        placeholder="Start typing your document..."
      />

      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="text-sm text-gray-400">
          <p>
            Path:{" "}
            {itemId ? desktopFileSystem.getItemPath(itemId).join(" › ") : ""}
          </p>
          <p>Last modified: {documentItem.modified.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}

export function ViewOptionsContent() {
  const [iconSize, setIconSize] = useState("medium");
  const [sortBy, setSortBy] = useState("name");
  const [showHidden, setShowHidden] = useState(false);

  return (
    <div className="p-6 h-full bg-white/5">
      <h3 className="text-xl font-semibold text-white mb-6">View Options</h3>

      <div className="space-y-6">
        <div>
          <label className="block text-gray-300 font-medium mb-2">
            Icon Size
          </label>
          <select
            value={iconSize}
            onChange={(e) => setIconSize(e.target.value)}
            className="w-full p-2 bg-white/10 border border-white/20 rounded-lg text-white"
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-300 font-medium mb-2">
            Sort By
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full p-2 bg-white/10 border border-white/20 rounded-lg text-white"
          >
            <option value="name">Name</option>
            <option value="date">Date Modified</option>
            <option value="size">Size</option>
            <option value="type">Type</option>
          </select>
        </div>

        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            id="showHidden"
            checked={showHidden}
            onChange={(e) => setShowHidden(e.target.checked)}
            className="rounded"
          />
          <label htmlFor="showHidden" className="text-gray-300">
            Show hidden files
          </label>
        </div>

        <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          Apply Changes
        </button>
      </div>
    </div>
  );
}

export function AboutSystemContent() {
  return (
    <div className="p-6 h-full bg-white/5">
      <div className="text-center mb-6">
        <div className="text-6xl mb-4">🍎</div>
        <h2 className="text-2xl font-bold text-white mb-2">macOS Portfolio</h2>
        <p className="text-gray-300">Version 1.0.0</p>
      </div>

      <div className="space-y-4 text-gray-300">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <strong className="text-white">Processor:</strong>
            <br />
            Apple M3 Pro
          </div>
          <div>
            <strong className="text-white">Memory:</strong>
            <br />
            16 GB
          </div>
          <div>
            <strong className="text-white">Graphics:</strong>
            <br />
            Apple M3 Pro GPU
          </div>
          <div>
            <strong className="text-white">Storage:</strong>
            <br />
            512 GB SSD
          </div>
        </div>

        <hr className="border-white/10" />

        <div>
          <strong className="text-white">Developer:</strong> Krishna
          <br />
          <strong className="text-white">Built with:</strong> Next.js,
          TypeScript, Tailwind CSS
          <br />
          <strong className="text-white">Framework:</strong> React 18 with
          Framer Motion
        </div>

        <div className="pt-4">
          <p className="text-sm text-gray-400">
            This macOS-inspired portfolio showcases modern web development with
            authentic desktop interactions, draggable windows, and a fully
            functional terminal interface.
          </p>
        </div>
      </div>
    </div>
  );
}
