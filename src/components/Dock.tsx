"use client";

import { Sun, Moon, Twitter, Linkedin, Youtube, Terminal } from "lucide-react";
import { useTheme } from "next-themes";
import { useWindow } from "@/context/WindowContext";

interface DockItemProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  href?: string;
}

function DockItem({ icon, label, onClick, href }: DockItemProps) {
  const handleClick = () => {
    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      onClick();
    }
  };

  return (
    <div
      className="group relative flex items-center justify-center w-12 h-12 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:scale-110 transition-all duration-200 cursor-pointer"
      onClick={handleClick}
      title={label}
    >
      <div className="text-white group-hover:scale-110 transition-transform">
        {icon}
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-14 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        {label}
      </div>
    </div>
  );
}

export function Dock() {
  const { theme, setTheme } = useTheme();
  const { openWindow } = useWindow();

  const dockItems = [
    {
      icon: theme === "dark" ? <Sun size={20} /> : <Moon size={20} />,
      label: theme === "dark" ? "Light Mode" : "Dark Mode",
      onClick: () => setTheme(theme === "dark" ? "light" : "dark"),
    },
    {
      icon: <Twitter size={20} />,
      label: "X (Twitter)",
      onClick: () => {},
      href: "https://x.com/krishnax",
    },
    {
      icon: <Linkedin size={20} />,
      label: "LinkedIn",
      onClick: () => {},
      href: "https://linkedin.com/in/krishna",
    },
    {
      icon: <Youtube size={20} />,
      label: "YouTube",
      onClick: () => {},
      href: "https://youtube.com/@krishna",
    },
    {
      icon: <Terminal size={20} />,
      label: "Terminal",
      onClick: () => openWindow("terminal"),
    },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40">
      <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20">
        {dockItems.map((item, index) => (
          <DockItem
            key={index}
            icon={item.icon}
            label={item.label}
            onClick={item.onClick}
            href={item.href}
          />
        ))}
      </div>
    </div>
  );
}
