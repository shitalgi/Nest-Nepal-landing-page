# Nest Nepal Landing Page

A modern, responsive landing page for Nest Nepal - Google Workspace solutions provider for Nepali businesses.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel

## ✨ Features

- ✅ Fully responsive design (Mobile & Desktop)
- ✅ Component-based architecture
- ✅ Interactive countdown timer
- ✅ Accordion FAQ section
- ✅ Smooth scrolling navigation
- ✅ Production-ready code structure
- ✅ SEO optimized
- ✅ Performance optimized

## 📁 Project Structure

```
nest-nepal-landing/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header/
│   │   └── Header.tsx
│   ├── Hero/
│   │   └── Hero.tsx
│   ├── PricingSection/
│   │   └── PricingSection.tsx
│   ├── Solutions/
│   │   └── Solutions.tsx
│   ├── FAQ/
│   │   └── FAQ.tsx
│   ├── ContactCTA/
│   │   └── ContactCTA.tsx
│   └── Footer/
│       └── Footer.tsx
├── public/
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18+ and npm/yarn installed
- Git installed

### Step 1: Clone the repository

```bash
git clone <your-repository-url>
cd nest-nepal-landing
```

### Step 2: Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Step 3: Run the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 🚢 Deployment to Vercel

### Method 1: Deploy via Vercel Dashboard (Recommended)

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Sign in with your Git provider
4. Click "Add New Project"
5. Import your repository
6. Vercel will auto-detect Next.js and configure settings
7. Click "Deploy"
8. Your site will be live at `https://your-project-name.vercel.app`

### Method 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎨 Component Overview

### Header
- Sticky navigation bar
- Mobile menu toggle
- Smooth scroll links

### Hero Section
- Dynamic countdown timer
- Bilingual content (English/Nepali)
- CTA buttons
- Video placeholder
- Trust badges

### Pricing Section
- Dark theme pricing card
- Feature categorization
- Google Workspace tools grid

### Solutions
- Three solution cards
- Feature highlights
- Brand showcase

### FAQ
- Accordion functionality
- Expandable Q&A items

### Contact CTA
- Sales contact information
- Visual appeal with gradients

### Footer
- Company information
- Quick links
- Social media links
- Contact details

## 🎯 Key Features Implemented

1. **Mobile-First Design:** All components are optimized for mobile devices first
2. **Interactive Elements:** Countdown timer, accordion FAQs, mobile menu
3. **Smooth Animations:** Hover effects, transitions, scale transforms
4. **Clean Code:** TypeScript strict mode, component modularity
5. **SEO Ready:** Proper meta tags and semantic HTML
6. **Performance:** Optimized images, lazy loading ready

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    blue: '#1a73e8',
    darkBlue: '#0b1f8f',
  },
  // Add more custom colors
}
```

### Content
Update component files in the `components/` directory to modify text and content.

### Styling
All styling uses Tailwind CSS utility classes. Modify classes directly in component files.

## 📊 Performance Optimization

- ✅ Component code splitting
- ✅ Lazy loading images
- ✅ Optimized fonts (Inter via next/font)
- ✅ Minimal dependencies
- ✅ Production build optimization

## 🧪 Testing

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## 📝 Notes for Internship Submission

This implementation includes:

1. ✅ **Component-based structure** - All sections are separate, reusable components
2. ✅ **Responsive design** - Fully functional on mobile and desktop
3. ✅ **Production-ready code** - Clean, maintainable, and scalable
4. ✅ **TypeScript** - Type-safe code throughout
5. ✅ **Tailwind CSS** - Utility-first styling
6. ✅ **Next.js App Router** - Modern Next.js architecture
7. ✅ **Vercel deployment ready** - Optimized for Vercel platform

## 📞 Support

For any questions or issues, please contact the development team.

## 📄 License

This project is created for Nest Nepal Frontend Internship Application.

---

**Developed with ❤️ for Nest Nepal**
