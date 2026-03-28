# 💬 Chat.App - Modern Real-Time Chat Interface

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8?style=for-the-badge&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A beautiful, modern chat application interface with real-time messaging, social features, and multi-language support.**

</div>

---

## �� Overview

Chat.App is a **frontend-only demonstration** of a modern chat application interface, built with Next.js 16, TypeScript, and TailwindCSS. It showcases a complete chat ecosystem including authentication, real-time messaging UI, social networking features, and a beautiful design system.

> **⚠️ Important Note:** This is a **UI/UX demonstration project** without a backend. All data is mocked using static TypeScript files. The application uses simulated authentication to allow easy exploration of all features.

---

## ✨ Features

### 🔐 Authentication & Security
- **Sign In / Sign Up** - Complete authentication flow with form validation
- **2FA Support** - Two-factor authentication interface (UI only)
- **Google OAuth UI** - Social login button (visual representation)
- **Protected Routes** - Navigation guards for authenticated pages

### 💬 Messaging & Communication
- **Real-Time Chat Interface** - Beautiful message bubbles and conversation UI
- **Multiple Conversations** - Switch between different chat threads
- **Friend System** - Add friends, manage requests, accept/decline
- **Online Status** - See who's online/offline in real-time (visual indicator)
- **Message Timestamps** - Formatted relative time ("2m ago", "1h ago")

### 📱 Social Features
- **News Feed** - Create posts, like, comment on content
- **User Profiles** - View and edit user information
- **Search Users** - Find and connect with new people
- **Notifications** - Real-time notification center
- **Friend Requests** - Incoming/outgoing request management

### 🎨 Design & UX
- **Glassmorphism Design** - Modern glass-effect UI components
- **Dark Theme** - Sleek dark mode with emerald accents
- **Responsive Layout** - Works seamlessly on mobile, tablet, and desktop
- **Smooth Animations** - Polished transitions and micro-interactions
- **Custom Typography** - Orbitron font for futuristic feel

### 🌍 Internationalization (i18n)
- **3 Languages Supported:**
  - 🇬🇧 English
  - 🇫🇷 French (Français)
  - 🇪🇸 Spanish (Español)
- **300+ Translated Keys** - Complete translation coverage
- **Dynamic Language Switching** - Change language on the fly

### ⚙️ Settings & Customization
- **Profile Editor** - Update avatar, bio, location, etc.
- **Privacy Controls** - Online/offline visibility toggle
- **2FA Management** - Enable/disable two-factor authentication
- **Blocked Users** - User blocking interface
- **Account Deletion** - Account removal with confirmation

### 📄 Legal Pages
- **Terms of Service** - Complete legal documentation
- **Privacy Policy** - Data handling and privacy information
- **Community Guidelines** - User conduct rules

---

## 🛠️ Tech Stack

### Core Technologies
- **[Next.js 16.1.6](https://nextjs.org/)** - React framework with App Router
- **[TypeScript 5.0](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[React 19](https://react.dev/)** - UI component library
- **[TailwindCSS 3.4](https://tailwindcss.com/)** - Utility-first CSS framework

### Libraries & Tools
- **[next-intl](https://next-intl-docs.vercel.app/)** - Internationalization for Next.js
- **[Lucide React](https://lucide.dev/)** - Beautiful icon library
- **[DiceBear Avatars](https://www.dicebear.com/)** - Avatar generation API
- **ESLint** - Code quality and linting

### Design Patterns
- **Component-Driven Development** - Reusable UI components
- **Context API** - State management (Auth, Notifications, Chat Badges)
- **Custom Hooks** - Shared logic abstraction
- **TypeScript Interfaces** - Strict type definitions

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18.0 or higher
- **npm** or **yarn** or **pnpm**

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/chat-interface-design-system.git

# Navigate to project directory
cd chat-interface-design-system

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

---

## 🎭 Demo Mode (No Backend Required)

This project runs entirely in the browser without a backend API. Here's how to explore all features:

### Option 1: Use Sign In (Recommended)
1. Go to [http://localhost:3000](http://localhost:3000)
2. Click **"Sign In"** or **"Get Started"**
3. Enter any credentials (they won't be validated)
4. Click **"Sign In"** - you'll be redirected to the home page
5. Explore all features! 🎉

### Option 2: Direct URL Navigation
You can also navigate directly to any page:
- **Home/Feed:** `/home`
- **Chat:** `/chat`
- **Friends:** `/friends`
- **Search:** `/search`
- **Notifications:** `/notifications`
- **Settings:** `/settings`
- **Profile:** `/profile`

### Mock Data
The app comes with pre-populated mock data:
- **Current User:** Mohamed (Casablanca, Morocco)
- **Friends:** Ahmed, Aissam, Marouan
- **Pending Requests:** Abdel
- **Other Users:** Issa, Yassine, Hamza, Omar
- **Posts, Messages, Notifications** - All populated with sample data

---

## 📁 Project Structure

```
chat-interface-design-system/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── (app)/               # Authenticated pages
│   │   │   ├── chat/           # Chat interface
│   │   │   ├── friends/        # Friends management
│   │   │   ├── home/           # News feed
│   │   │   ├── notifications/  # Notification center
│   │   │   ├── profile/        # User profiles
│   │   │   ├── search/         # User search
│   │   │   └── settings/       # App settings
│   │   ├── (public)/           # Public pages
│   │   │   ├── signin/         # Sign in page
│   │   │   └── signup/         # Sign up page
│   │   ├── legal/              # Legal pages
│   │   └── page.tsx            # Landing page
│   ├── components/
│   │   ├── chat/               # Chat components
│   │   ├── feed/               # Feed/post components
│   │   ├── features/           # Feature components
│   │   ├── microComponents/    # Small reusable components
│   │   └── ui/                 # UI library components
│   ├── lib/
│   │   ├── auth-context.tsx    # Authentication context
│   │   ├── mock-data.ts        # Mock data source
│   │   └── api.ts              # API functions (demo)
│   └── styles/
│       └── globals.css         # Global styles
├── messages/                    # Translation files
│   ├── en.json                 # English (300 keys)
│   ├── fr.json                 # French (300 keys)
│   └── es.json                 # Spanish (300 keys)
└── public/                      # Static assets
```

---

## 🌐 Language Support

The application supports 3 languages with **300+ translation keys**:

```
Settings → Language → Choose EN / FR / ES
```

All UI text is translated:
- Navigation menus
- Form labels and placeholders
- Error messages
- Success notifications
- Legal documents
- Feature descriptions

---

## 🎨 Design System

### Color Palette
- **Primary:** Emerald Green (`#34D399`)
- **Background:** Dark (`#0A0A0A`, `#0D1A18`)
- **Glass Effects:** `rgba(255, 255, 255, 0.05)`
- **Borders:** `rgba(255, 255, 255, 0.1)`

### Typography
- **Headings:** Orbitron (Futuristic, Sci-Fi)
- **Body:** System Font Stack

### Components
All components use:
- Glassmorphism effects
- Backdrop blur
- Smooth hover transitions
- Consistent spacing (Tailwind spacing scale)

---

## 🚧 Known Limitations

Since this is a **frontend-only demo**:

- ❌ No real authentication (simulated)
- ❌ No data persistence (refreshing resets state)
- ❌ No actual real-time messaging (WebSocket simulation)
- ❌ No file uploads (visual representation only)
- ❌ No actual email/password validation
- ✅ All UI/UX features are fully functional
- ✅ Perfect for portfolio, learning, or design showcase

---

## 📝 Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Create optimized build
npm start            # Run production build

# Code Quality
npm run lint         # Run ESLint
```

---

## 🤝 Contributing

This is a demonstration project, but suggestions and improvements are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- **Next.js Team** - Amazing React framework
- **Vercel** - Hosting and deployment platform
- **TailwindCSS** - Fantastic utility-first CSS
- **Lucide Icons** - Beautiful icon library
- **DiceBear** - Avatar generation API

---

<div align="center">

**⭐ If you like this project, please give it a star! ⭐**

Made with ❤️ using Next.js, TypeScript, and TailwindCSS

</div>
