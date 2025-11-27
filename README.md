# 🌸 Her Echo — Amplifying Women’s Voices Through Storytelling

## 📋 Project Overview
**Her Echo** is a modern, responsive web application designed as a platform for amplifying women’s voices through storytelling.  
It serves as a community hub where women can share their personal journeys, experiences, and inspire others through video content and written stories.  
The platform focuses on **empowerment, connection, and creating a safe space for authentic expression.**

---

## 🎯 Purpose & Features

### 🌼 Core Features
- 🎥 **Video Storytelling Platform:** YouTube video integration showcasing inspiring stories from women leaders.  
- 💬 **Community Engagement:** Interactive features including likes, comments, and story sharing.  
- 🔐 **User Authentication:** Sign-in system with dialog-based forms.  
- 🌍 **Feature Showcase:** Displays platform capabilities like story sharing, community connection, and global reach.  
- 📱 **Responsive Design:** Fully mobile-friendly with smooth animations and transitions.  
- ✉️ **Call-to-Action:** Email signup and membership enrollment functionality.  

---

## 🛠️ Technology Stack

### ⚙️ Core Technologies
- **React 18+** — Frontend framework using hooks (`useState` for state management)  
- **TypeScript** — Type-safe development  
- **Tailwind CSS v4.0** — Modern utility-first CSS framework  
- **Vite** — Build tool and development server  

### 🧩 UI Component Libraries
- **shadcn/ui** — High-quality, accessible components including:  
  `Dialog`, `Button`, `Card`, `Badge`, `Input`, `Label`  
  + Form validation and Toast notifications (Sonner)

### 🎨 Icon Library
- **Lucide React** — Clean, consistent icons (Mic, Heart, Users, Play, etc.)

### 🌐 External Integrations
- **YouTube Embed API** — For video playback  
- **Unsplash API** — For fetching high-quality stock images  

### 🧰 Additional Libraries
- **Sonner (v2.0.3)** — Toast notification system  
- **React Hook Form (v7.55.0)** — Form handling and validation  

---

## 🎨 Design System

### 🎨 Color Palette
| Role | Color | Description |
|------|--------|-------------|
| Primary Gradient | `#7c3aed → #ec4899` | Purple → Pink |
| Accent Colors | Rose, Indigo, Blue | Gradients & Highlights |
| Background | White, Purple-50, Pink-50 | Neutral tones |

### 🖋 Typography
- Responsive text scaling (`text-5xl` to `text-7xl`)  
- Font customization via `globals.css`

### 🧱 Layout Features
- Sticky navigation bar with blur backdrop  
- Grid-based responsive layout (1–4 columns)  
- Card-based content presentation  
- Gradient overlays and soft shadow effects  

---
```
## 📁 Project Structure

├── App.tsx # Main application entry point
├── components/
│ ├── CTASection.tsx # Email signup section
│ ├── FeaturesSection.tsx # Platform features grid
│ ├── SignInDialog.tsx # Authentication modal
│ ├── StoriesSection.tsx # Video stories showcase
│ ├── VideoDialog.tsx # YouTube video player
│ ├── figma/
│ │ └── ImageWithFallback.tsx # Handles image fallback
│ └── ui/ # shadcn/ui components (40+)
└── styles/
└── globals.css # Global styles & design tokens
```
yaml
Copy code

---

## ✨ Key Interactive Features
- 🌀 **Smooth Scroll Navigation** — Scrolls smoothly to sections  
- 📺 **Video Modals** — Fullscreen YouTube playback in dialogs  
- ✅ **Form Validation** — Email & password validation with feedback  
- 🔔 **Toast Notifications** — Real-time action feedback  
- 🎭 **Hover Effects** — Scale transforms, color transitions, shadows  
- 📱 **Responsive Grid Layouts** — Adaptable to all screen sizes  

---

## 🎬 Figma Integration
Although not imported directly from Figma, **Her Echo** was designed using **Figma Make**, supporting:
- 🧠 AI-powered design-to-code conversion  
- 🎨 Component-based architecture matching Figma’s design system  
- 📏 Responsive breakpoints aligned with Figma frames  
- 🌈 Gradient effects achievable via Figma assets  
- 🖼️ `ImageWithFallback` ready for direct Figma imports  

---

## 🚀 Development Highlights
- **Component Modularity:** Cleanly separated, reusable components  
- **Type Safety:** Full TypeScript integration  
- **Accessibility:** Semantic HTML + ARIA-compliant shadcn components  
- **Performance:** Optimized images & lazy loading  
- **User Experience:** Consistent transitions and real-time feedback  

---

## 💖 About the Project
This project demonstrates **modern web development best practices**, blending **beautiful UI design** with **robust functionality**.  
Her Echo aims to build a **global platform for women’s empowerment**, encouraging connection and storytelling that inspire meaningful change.

---

## 🧩 Future Enhancements
- User profile pages with badges  
- AI-powered story summarization  
- Multilingual support  
- Dark mode toggle  
- Admin dashboard for moderation  

---

## 🧕 Author
**👩‍💻 M. Nivetha**  
B.Tech Artificial Intelligence & Machine Learning, R.M.D. Engineering College  

---

⭐ _If you like this project, give it a star on GitHub and follow for more empowering tech projects!_ 🌸
