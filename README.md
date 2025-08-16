# macOS Portfolio Website

A stunning macOS-inspired portfolio website built with modern web technologies, featuring draggable windows, a functional terminal, and authentic macOS design elements.

## ✨ Features

### 🖥️ **macOS Desktop Experience**

- **Authentic macOS UI**: Complete with menu bar, dock, and desktop icons
- **Draggable Windows**: Custom-built drag system without external dependencies
- **Window Management**: Traffic light controls (close, minimize, maximize)
- **Z-Index Management**: Proper window layering with focus management
- **Glassmorphism Effects**: Beautiful backdrop-blur throughout the interface

### 💻 **Interactive Terminal**

- **Terminal Interface**: Black background with green text for authentic feel
- **Command System**: Full set of Unix-like commands
- **Password Protection**: Secure root access with "krishna" password
- **Command History**: Arrow key navigation through previous commands
- **Real-time Clock**: Live updating time display in menu bar

### 🔐 **Admin Panel**

- **Content Management**: Edit portfolio, services, contact, and about sections
- **Live Preview**: See changes in real-time as you type
- **Tabbed Interface**: Clean navigation between content sections
- **Save Indicator**: Visual feedback for unsaved changes

### 🎨 **Portfolio Sections**

- **Portfolio**: Showcase projects with GitHub and demo links
- **Services**: Professional services with detailed descriptions
- **Contact**: Interactive contact form with social media links
- **Responsive Design**: Works perfectly on all screen sizes

### 🌙 **Theme System**

- **Dark/Light Mode**: Toggle between themes with smooth transitions
- **Theme Persistence**: Remembers user preference
- **System Theme**: Automatically detects system preference

## 🚀 Tech Stack

- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for utility-first styling
- **Animations**: Framer Motion for smooth animations
- **Icons**: Lucide React for beautiful icons
- **Theme**: next-themes for theme management

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/krishna/macos-portfolio.git
cd macos-portfolio
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000) to see the result.

## 🎮 Usage

### Desktop Interaction

- **Double-click** desktop icons to open windows
- **Drag** windows by their title bars
- **Click** traffic lights to close, minimize, or maximize windows
- **Use dock** to toggle theme, access social media, or open terminal

### Terminal Commands

```bash
help     # Show available commands
clear    # Clear terminal history
whoami   # Display current user
date     # Show current date and time
ls       # List available applications
root     # Access admin panel (password: krishna)
```

### Admin Panel Access

1. Open terminal from dock
2. Type `root` command
3. Enter password: `krishna`
4. Admin panel opens automatically

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles and themes
│   ├── layout.tsx         # Root layout with theme provider
│   └── page.tsx           # Main desktop interface
├── components/            # React components
│   ├── AdminPanel.tsx     # Content management system
│   ├── ContactContent.tsx # Contact window content
│   ├── DesktopIcons.tsx   # Desktop icon grid
│   ├── Dock.tsx           # Bottom dock with controls
│   ├── MenuBar.tsx        # Top menu bar with clock
│   ├── PortfolioContent.tsx # Portfolio window content
│   ├── ServicesContent.tsx  # Services window content
│   ├── Terminal.tsx       # Terminal emulator
│   ├── theme-provider.tsx # Theme context provider
│   └── Window.tsx         # Draggable window wrapper
├── context/               # React contexts
│   └── WindowContext.tsx  # Window state management
└── hooks/                 # Custom React hooks
    └── useDraggable.ts    # Custom drag functionality
```

## 🎨 Customization

### Colors and Themes

Edit `src/app/globals.css` to modify:

- Color variables for light/dark themes
- Glassmorphism effects
- Animation timings
- Desktop background gradients

### Content

Use the admin panel to edit:

- Portfolio projects and descriptions
- Services and offerings
- Contact information
- About section content

### Terminal Commands

Add new commands in `src/components/Terminal.tsx`:

```typescript
case 'yourcommand':
  addOutput(['Your response here', ''])
  break
```

## 📱 Responsive Design

The portfolio automatically adapts to different screen sizes:

- **Desktop**: Full window interface with drag functionality
- **Tablet**: Optimized layout with touch-friendly interactions
- **Mobile**: Stacked layout with accessible controls

## 🔧 Advanced Features

### Custom Drag System

- No external drag libraries
- Constraint-based positioning
- Smooth mouse/touch handling
- Viewport boundary detection

### Window Management

- Automatic centering on open
- Z-index based focus system
- Memory efficient state management
- Smooth open/close animations

### Terminal Emulation

- Command history with arrow keys
- Password masking for security
- Scrollable output buffer
- Cursor simulation

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload ./out directory to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by macOS Big Sur design language
- Icons provided by [Lucide React](https://lucide.dev)
- Animations powered by [Framer Motion](https://framer.com/motion)
- Built with [Next.js](https://nextjs.org) and [Tailwind CSS](https://tailwindcss.com)

## 📧 Contact

- **Website**: [krishna.com](https://krishna.com)
- **Email**: hello@krishna.com
- **Twitter**: [@krishnax](https://x.com/krishnax)
- **LinkedIn**: [/in/krishna](https://linkedin.com/in/krishna)
- **GitHub**: [/krishna](https://github.com/krishna)

---

**Made with ❤️ by Krishna**

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
