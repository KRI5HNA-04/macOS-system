"use client";

import { Github, ExternalLink, Code } from "lucide-react";

export function PortfolioContent() {
  const projects = [
    {
      title: "macOS Portfolio",
      description:
        "A macOS-inspired portfolio website with draggable windows and terminal",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      github: "https://github.com/krishna/macos-portfolio",
      demo: "https://portfolio.krishna.com",
    },
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with modern UI and payment integration",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "https://github.com/krishna/ecommerce",
      demo: "https://shop.krishna.com",
    },
    {
      title: "Task Management App",
      description: "Collaborative task management with real-time updates",
      tech: ["Vue.js", "Express", "Socket.io", "PostgreSQL"],
      github: "https://github.com/krishna/taskmanager",
      demo: "https://tasks.krishna.com",
    },
  ];

  return (
    <div className="p-6 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">Portfolio</h1>
          <p className="text-gray-300 text-lg">
            Showcasing my latest projects and technical expertise in modern web
            development.
          </p>
        </header>

        <div className="grid gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 rounded-lg p-6 border border-white/10"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-300">{project.description}</p>
                </div>
                <Code className="text-blue-400 flex-shrink-0" size={24} />
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex space-x-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                >
                  <Github size={16} />
                  <span>Code</span>
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
                >
                  <ExternalLink size={16} />
                  <span>Demo</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400">
            More projects available on{" "}
            <a
              href="https://github.com/krishna"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
