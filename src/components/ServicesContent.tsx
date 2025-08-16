"use client";

import { Monitor, Smartphone, Palette, Zap, Clock, Shield } from "lucide-react";

export function ServicesContent() {
  const services = [
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Web Development",
      description:
        "Custom websites and web applications built with modern technologies",
      features: [
        "React/Next.js",
        "TypeScript",
        "Responsive Design",
        "Performance Optimization",
      ],
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Development",
      description: "Cross-platform mobile applications for iOS and Android",
      features: [
        "React Native",
        "Flutter",
        "Native Performance",
        "App Store Deployment",
      ],
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description:
        "User-centered design that combines aesthetics with functionality",
      features: [
        "Figma/Sketch",
        "Design Systems",
        "User Research",
        "Prototyping",
      ],
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Performance Optimization",
      description: "Speed up your applications and improve user experience",
      features: [
        "Core Web Vitals",
        "Bundle Optimization",
        "Caching Strategies",
        "SEO",
      ],
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Consulting",
      description:
        "Technical guidance and architecture planning for your projects",
      features: [
        "Code Review",
        "Technology Selection",
        "Best Practices",
        "Team Training",
      ],
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Maintenance & Support",
      description: "Ongoing support and maintenance for your applications",
      features: [
        "Bug Fixes",
        "Security Updates",
        "Feature Enhancements",
        "24/7 Support",
      ],
    },
  ];

  return (
    <div className="p-6 h-full overflow-auto">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-4">Services</h1>
          <p className="text-gray-300 text-lg">
            Professional web development services to bring your ideas to life
            with cutting-edge technology.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/5 rounded-lg p-6 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-blue-400">{service.icon}</div>
                <h3 className="text-xl font-semibold text-white">
                  {service.title}
                </h3>
              </div>

              <p className="text-gray-300 mb-4">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center space-x-2 text-gray-400"
                  >
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg p-6 border border-blue-500/20">
          <h3 className="text-xl font-semibold text-white mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-gray-300 mb-4">
            Let&apos;s discuss how I can help bring your vision to reality with
            modern web technologies.
          </p>
          <div className="flex space-x-4">
            <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
              Get Quote
            </button>
            <button className="px-6 py-2 border border-white/20 text-white hover:bg-white/10 rounded-lg transition-colors">
              View Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
