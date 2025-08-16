"use client";

import { useState } from "react";
import { Save, Edit3 } from "lucide-react";

interface ContentSection {
  id: string;
  title: string;
  content: string;
}

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState("portfolio");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [sections, setSections] = useState<Record<string, ContentSection>>({
    portfolio: {
      id: "portfolio",
      title: "Portfolio",
      content:
        "Welcome to my portfolio section. Here you can showcase your projects, skills, and achievements.\n\nFeel free to customize this content through the admin panel.",
    },
    services: {
      id: "services",
      title: "Services",
      content:
        "I offer a range of professional services including:\n\n• Web Development\n• UI/UX Design\n• Consulting\n• Technical Support\n\nContact me to discuss your project needs.",
    },
    contact: {
      id: "contact",
      title: "Contact",
      content:
        "Get in touch with me:\n\nEmail: hello@krishna.com\nLinkedIn: linkedin.com/in/krishna\nTwitter: @krishnax\n\nI look forward to hearing from you!",
    },
    about: {
      id: "about",
      title: "About",
      content:
        "This is a macOS-inspired portfolio website built with Next.js, TypeScript, and Tailwind CSS.\n\nFeatures:\n• Draggable windows\n• Terminal access\n• Admin panel\n• Dark/light mode\n• Glassmorphism design",
    },
  });

  const tabs = [
    { id: "portfolio", label: "Portfolio" },
    { id: "services", label: "Services" },
    { id: "contact", label: "Contact" },
    { id: "about", label: "About" },
  ];

  const handleContentChange = (sectionId: string, newContent: string) => {
    setSections((prev) => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        content: newContent,
      },
    }));
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    // In a real app, this would save to a backend
    console.log("Saving content:", sections);
    setHasUnsavedChanges(false);

    // Show success message
    alert("Content saved successfully!");
  };

  const currentSection = sections[activeTab];

  return (
    <div className="h-full bg-gray-900/90 text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <Edit3 size={20} className="text-blue-400" />
          <h1 className="text-lg font-semibold">Content Management</h1>
        </div>

        <button
          onClick={handleSave}
          disabled={!hasUnsavedChanges}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors"
        >
          <Save size={16} />
          <span>{hasUnsavedChanges ? "Save Changes" : "Saved"}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? "text-blue-400 border-blue-400 bg-gray-800/50"
                : "text-gray-400 border-transparent hover:text-white hover:bg-gray-800/30"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Editor */}
      <div className="flex h-full">
        {/* Editor */}
        <div className="flex-1 p-4">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              {currentSection.title} Content
            </label>
            <textarea
              value={currentSection.content}
              onChange={(e) => handleContentChange(activeTab, e.target.value)}
              className="w-full h-64 p-4 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none font-mono text-sm"
              placeholder="Enter your content here..."
            />
          </div>
        </div>

        {/* Live Preview */}
        <div className="w-1/2 p-4 border-l border-gray-700">
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-300 mb-2">
              Live Preview
            </h3>
          </div>
          <div className="bg-gray-800 border border-gray-600 rounded-lg p-4 h-64 overflow-auto">
            <div className="prose prose-invert max-w-none">
              <h2 className="text-xl font-semibold text-white mb-4">
                {currentSection.title}
              </h2>
              <div className="text-gray-300 whitespace-pre-wrap">
                {currentSection.content}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gray-800 border-t border-gray-700 flex items-center justify-between px-4 text-xs text-gray-400">
        <div>Editing: {currentSection.title}</div>
        <div>
          {hasUnsavedChanges && (
            <span className="text-yellow-400">• Unsaved changes</span>
          )}
        </div>
      </div>
    </div>
  );
}
