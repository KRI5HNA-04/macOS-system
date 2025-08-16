"use client";

import { useState, useEffect, useRef } from "react";
import { useWindow } from "@/context/WindowContext";

export function Terminal() {
  const [output, setOutput] = useState<string[]>([
    "Welcome to Krishna Terminal v1.0.0",
    'Type "help" for available commands.',
    "",
  ]);
  const [currentInput, setCurrentInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isPasswordMode, setIsPasswordMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const { openWindow } = useWindow();

  useEffect(() => {
    // Focus input when terminal opens
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    // Scroll to bottom when output changes
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [output]);

  const addOutput = (text: string | string[]) => {
    const lines = Array.isArray(text) ? text : [text];
    setOutput((prev) => [...prev, ...lines]);
  };

  const getCurrentTime = () => {
    return new Date().toLocaleString();
  };

  const handleCommand = (command: string) => {
    const trimmedCommand = command.trim().toLowerCase();

    if (isPasswordMode) {
      setIsPasswordMode(false);
      setShowPassword(false);

      if (command === "krishna") {
        addOutput(["Authentication successful. Accessing admin panel...", ""]);
        setTimeout(() => {
          openWindow("admin");
        }, 1000);
      } else {
        addOutput(["Authentication failed. Access denied.", ""]);
      }
      return;
    }

    // Add command to output
    addOutput(`guest@krishna:~$ ${command}`);

    // Add to history
    if (command.trim()) {
      setCommandHistory((prev) => [...prev, command.trim()]);
    }

    // Process commands
    switch (trimmedCommand) {
      case "help":
        addOutput([
          "Available commands:",
          "  help     - Show this help message",
          "  clear    - Clear terminal history",
          "  whoami   - Display current user",
          "  date     - Show current date and time",
          "  ls       - List available applications",
          "  root     - Access root privileges (password required)",
          "",
        ]);
        break;

      case "clear":
        setOutput([
          "Welcome to Krishna Terminal v1.0.0",
          'Type "help" for available commands.',
          "",
        ]);
        break;

      case "whoami":
        addOutput(["guest", ""]);
        break;

      case "date":
        addOutput([getCurrentTime(), ""]);
        break;

      case "ls":
        addOutput(["Portfolio.app    Services.app    Contact.app", ""]);
        break;

      case "root":
        addOutput("Password required for root access:");
        setIsPasswordMode(true);
        setShowPassword(true);
        break;

      case "":
        addOutput("");
        break;

      default:
        addOutput([
          `Command not found: ${command}`,
          'Type "help" for available commands.',
          "",
        ]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(currentInput);
      setCurrentInput("");
      setHistoryIndex(-1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = Math.min(commandHistory.length - 1, historyIndex + 1);
        if (
          newIndex === commandHistory.length - 1 &&
          historyIndex === commandHistory.length - 1
        ) {
          setHistoryIndex(-1);
          setCurrentInput("");
        } else {
          setHistoryIndex(newIndex);
          setCurrentInput(commandHistory[newIndex]);
        }
      }
    }
  };

  return (
    <div
      className="h-full terminal p-4 font-mono-macos text-sm"
      onClick={() => inputRef.current?.focus()}
    >
      <div
        ref={terminalRef}
        className="h-full overflow-auto scrollbar-thin scrollbar-thumb-green-400/20"
      >
        {/* Output */}
        <div className="mb-2">
          {output.map((line, index) => (
            <div key={index} className="whitespace-pre-wrap">
              {line}
            </div>
          ))}
        </div>

        {/* Input Line */}
        <div className="flex items-center">
          <span className="text-green-400 mr-2">
            {isPasswordMode ? "Password:" : "guest@krishna:~$"}
          </span>
          <input
            ref={inputRef}
            type={
              isPasswordMode ? (showPassword ? "password" : "text") : "text"
            }
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none text-green-400 font-inherit"
            style={{
              color: "inherit",
              fontSize: "inherit",
              fontFamily: "inherit",
            }}
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        {/* Blinking cursor */}
        <div className="inline-block w-2 h-4 bg-green-400 animate-pulse ml-1" />
      </div>
    </div>
  );
}
