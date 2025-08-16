"use client";

import { useState, useEffect } from "react";
import { User } from "lucide-react";
import { useWindow } from "@/context/WindowContext";

export function MenuBar() {
  const [currentTime, setCurrentTime] = useState("");
  const { openWindow } = useWindow();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setCurrentTime(formatter.format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-10 bg-black/20 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-4 z-50 text-white text-sm">
      <div className="flex items-center space-x-4">
        <div className="text-white font-semibold">🍎</div>
        <button
          className="flex items-center space-x-1 hover:bg-white/10 px-2 py-1 rounded"
          onClick={() => openWindow("about-system")}
        >
          <User size={14} />
          <span>About System</span>
        </button>
      </div>

      <div className="font-medium">{currentTime}</div>
    </div>
  );
}
