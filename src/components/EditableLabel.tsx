"use client";

import { useState, useRef, useEffect } from "react";

interface EditableLabelProps {
  initialValue: string;
  onSave: (newValue: string) => void;
  onCancel?: () => void;
  isEditing: boolean;
  className?: string;
}

export function EditableLabel({
  initialValue,
  onSave,
  onCancel,
  isEditing,
  className = "",
}: EditableLabelProps) {
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSubmit = () => {
    const trimmedValue = value.trim();
    if (trimmedValue && trimmedValue !== initialValue) {
      onSave(trimmedValue);
    } else {
      onCancel?.();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      setValue(initialValue);
      onCancel?.();
    }
  };

  const handleBlur = () => {
    handleSubmit();
  };

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        className={`bg-white/90 text-black text-xs font-medium px-1 py-0.5 rounded border border-blue-400 outline-none ${className}`}
        style={{ width: "80px", textAlign: "center" }}
      />
    );
  }

  return (
    <span
      className={`text-white text-xs font-medium text-center drop-shadow-lg leading-tight max-w-full ${className}`}
    >
      {initialValue}
    </span>
  );
}
