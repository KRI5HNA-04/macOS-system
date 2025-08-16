"use client";

export interface DesktopItem {
  id: string;
  label: string;
  type: 'static' | 'folder' | 'document';
  parentId?: string; // For nested items
  children?: string[]; // IDs of child items
  created: Date;
  modified: Date;
}

export interface DesktopItemsState {
  items: { [id: string]: DesktopItem };
  rootItems: string[]; // IDs of items at desktop level
}

class DesktopFileSystem {
  private static instance: DesktopFileSystem;
  private state: DesktopItemsState;
  private listeners: ((state: DesktopItemsState) => void)[] = [];

  private constructor() {
    this.state = this.loadFromStorage();
  }

  static getInstance(): DesktopFileSystem {
    if (!DesktopFileSystem.instance) {
      DesktopFileSystem.instance = new DesktopFileSystem();
    }
    return DesktopFileSystem.instance;
  }

  subscribe(listener: (state: DesktopItemsState) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(listener => listener(this.state));
  }

  private saveToStorage() {
    if (typeof window !== 'undefined') {
      localStorage.setItem('desktopFileSystem', JSON.stringify(this.state));
    }
  }

  private loadFromStorage(): DesktopItemsState {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('desktopFileSystem');
        if (saved) {
          const parsed = JSON.parse(saved);
          // Convert date strings back to Date objects
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          Object.values(parsed.items).forEach((item: any) => {
            item.created = new Date(item.created);
            item.modified = new Date(item.modified);
          });
          return parsed;
        }
      } catch (error) {
        console.error('Failed to load desktop file system:', error);
      }
    }
    return { items: {}, rootItems: [] };
  }

  getState(): DesktopItemsState {
    return this.state;
  }

  createItem(type: 'folder' | 'document', parentId?: string): DesktopItem {
    const now = new Date();
    const baseLabel = type === 'folder' ? 'New Folder' : 'New Document';
    const existingLabels = Object.values(this.state.items)
      .filter(item => item.parentId === parentId && item.label.startsWith(baseLabel))
      .map(item => item.label);
    
    let label = baseLabel;
    let counter = 1;
    while (existingLabels.includes(label)) {
      label = `${baseLabel} ${counter}`;
      counter++;
    }

    const newItem: DesktopItem = {
      id: `${type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      label,
      type,
      parentId,
      children: type === 'folder' ? [] : undefined,
      created: now,
      modified: now,
    };

    this.state.items[newItem.id] = newItem;
    
    if (parentId) {
      // Add to parent's children
      const parent = this.state.items[parentId];
      if (parent && parent.children) {
        parent.children.push(newItem.id);
      }
    } else {
      // Add to root items
      this.state.rootItems.push(newItem.id);
    }

    this.saveToStorage();
    this.notify();
    return newItem;
  }

  renameItem(id: string, newLabel: string): boolean {
    const item = this.state.items[id];
    if (!item) return false;

    // Check for duplicate names in the same parent
    const siblings = item.parentId 
      ? this.state.items[item.parentId]?.children || []
      : this.state.rootItems;
    
    const duplicateExists = siblings.some(siblingId => {
      const sibling = this.state.items[siblingId];
      return sibling && sibling.id !== id && sibling.label === newLabel;
    });

    if (duplicateExists) {
      return false; // Name already exists
    }

    item.label = newLabel;
    item.modified = new Date();
    this.saveToStorage();
    this.notify();
    return true;
  }

  deleteItem(id: string): boolean {
    console.log('deleteItem called with id:', id);
    const item = this.state.items[id];
    if (!item) {
      console.log('Item not found:', id);
      return false;
    }

    console.log('Deleting item:', item);

    // Recursively delete children if it's a folder
    if (item.children) {
      [...item.children].forEach(childId => this.deleteItem(childId));
    }

    // Remove from parent's children or root items
    if (item.parentId) {
      const parent = this.state.items[item.parentId];
      if (parent && parent.children) {
        parent.children = parent.children.filter(childId => childId !== id);
      }
    } else {
      this.state.rootItems = this.state.rootItems.filter(itemId => itemId !== id);
    }

    // Remove the item itself
    delete this.state.items[id];

    console.log('State after deletion:', this.state);
    this.saveToStorage();
    this.notify();
    return true;
  }

  getItemsByParent(parentId?: string): DesktopItem[] {
    const itemIds = parentId 
      ? this.state.items[parentId]?.children || []
      : this.state.rootItems;
    
    return itemIds
      .map(id => this.state.items[id])
      .filter(Boolean)
      .sort((a, b) => {
        // Folders first, then by name
        if (a.type === 'folder' && b.type !== 'folder') return -1;
        if (a.type !== 'folder' && b.type === 'folder') return 1;
        return a.label.localeCompare(b.label);
      });
  }

  getItem(id: string): DesktopItem | undefined {
    return this.state.items[id];
  }

  getItemPath(id: string): string[] {
    const path: string[] = [];
    let currentItem = this.state.items[id];
    
    while (currentItem) {
      path.unshift(currentItem.label);
      if (currentItem.parentId) {
        currentItem = this.state.items[currentItem.parentId];
      } else {
        break;
      }
    }
    
    return path;
  }
}

export const desktopFileSystem = DesktopFileSystem.getInstance();
