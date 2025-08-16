"use client";

import { useState } from "react";
import { WindowProvider } from "@/context/WindowContext";
import { MenuBar } from "@/components/MenuBar";
import { DesktopIcons } from "@/components/DesktopIcons";
import { Dock } from "@/components/Dock";
import { Window } from "@/components/Window";
import { Terminal } from "@/components/Terminal";
import { AdminPanel } from "@/components/AdminPanel";
import { PortfolioContent } from "@/components/PortfolioContent";
import { ServicesContent } from "@/components/ServicesContent";
import { ContactContent } from "@/components/ContactContent";
import { ContextMenu } from "@/components/ContextMenu";
import {
  FolderContent,
  DocumentContent,
  ViewOptionsContent,
  AboutSystemContent,
} from "@/components/WindowContents";
import { useWindow, type WindowState } from "@/context/WindowContext";

function WindowManager() {
  const { windows } = useWindow();

  const renderWindowContent = (window: WindowState) => {
    switch (window.type) {
      case "portfolio":
        return <PortfolioContent />;
      case "services":
        return <ServicesContent />;
      case "contact":
        return <ContactContent />;
      case "admin":
        return <AdminPanel />;
      case "terminal":
        return <Terminal />;
      case "folder":
        return <FolderContent itemId={window.itemId} />;
      case "document":
        return <DocumentContent itemId={window.itemId} />;
      case "view-options":
        return <ViewOptionsContent />;
      case "about-system":
        return <AboutSystemContent />;
      default:
        return (
          <div className="p-6 text-white">Window content for {window.type}</div>
        );
    }
  };

  return (
    <>
      {windows.map((window) => (
        <Window key={window.id} window={window}>
          {renderWindowContent(window)}
        </Window>
      ))}
    </>
  );
}

function DesktopWithContextMenu() {
  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
  } | null>(null);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleCloseContextMenu = () => {
    setContextMenu(null);
  };

  return (
    <div
      className="h-screen w-screen desktop-bg overflow-hidden"
      onContextMenu={handleContextMenu}
      onClick={handleCloseContextMenu}
    >
      <MenuBar />
      <DesktopIcons />
      <Dock />
      <WindowManager />

      {contextMenu && (
        <ContextMenu position={contextMenu} onClose={handleCloseContextMenu} />
      )}
    </div>
  );
}

export default function Home() {
  return (
    <WindowProvider>
      <DesktopWithContextMenu />
    </WindowProvider>
  );
}
