# BrickLabs Website

A premium, modern website for the BrickLabs Lego Technic community featuring 1000+ build guides, competitions, forums, and AI-powered assistance.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📋 Features

- **1000+ Build Library**: Comprehensive guides with engineering principles
- **3D Animations**: Spline-powered LEGO brick stacking animation
- **Competition Platform**: "Build Your Dreams" competition system
- **Community Forum**: Discussion platform with categories
- **AI Chatbot**: Google Gemini-powered assistant
- **Responsive Design**: Mobile-first with modern UI/UX
- **TikTok Integration**: Optimized build guides for short-form content

## 🛠 Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Spline (3D animations)
- Google Gemini API
- Lucide React Icons

## 📁 Project Structure

```
bricklabs-app/
├── app/              # Next.js pages
├── components/        # React components
├── data/             # Static data (1000+ articles)
├── lib/              # Utilities
└── public/           # Static assets
```

## 🔧 Environment Variables

Create `.env.local`:

```env
GEMINI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_SPLINE_SCENE_URL=your_spline_scene_url
```

## 📦 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel deployment instructions.

## 🎨 Design

- Fonts: Poppins (headings) + Inter (body) - matching LEGO Education style
- Colors: LEGO red (#FF0000), beige, sand
- Design System: Figma-inspired tokens

## 📝 License

MIT
