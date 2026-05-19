# Ashvini's Portfolio

A modern, responsive portfolio website showcasing full-stack development skills, projects, and experience. Built with **Next.js 15**, **React 19**, and **Tailwind CSS**.

## Features

- ✨ **Fully Responsive Design** – Works seamlessly on mobile, tablet, and desktop
- 🎨 **Modern UI** – Clean, professional layout with glassmorphism effects
- ⚡ **Fast Performance** – Optimized with Next.js and static generation
- 📱 **Mobile-First** – Mobile navigation and adaptive layouts
- 🔗 **Social Links** – Quick access to GitHub, LinkedIn, and email
- 📄 **Resume Page** – Dedicated page to showcase qualifications

## Tech Stack

- **Frontend**: React 19, Next.js 15 (App Router)
- **Styling**: Tailwind CSS with PostCSS
- **Language**: TypeScript
- **Fonts**: Google Fonts (Inter)
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ashvininanthakumar/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` – Start development server
- `npm run build` – Build for production
- `npm start` – Start production server
- `npm run lint` – Run ESLint

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── api/                # API routes (if needed)
│   └── resume/
│       └── page.tsx        # Resume page
├── components/
│   ├── hero-section.tsx
│   ├── about-section.tsx
│   ├── skills-section.tsx
│   ├── projects-section.tsx
│   ├── experience-section.tsx
│   ├── contact-section.tsx
│   ├── site-header.tsx
│   ├── site-footer.tsx
│   ├── button-link.tsx
│   └── section-heading.tsx
├── lib/
│   └── content.ts          # Centralized content data
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json
```

## Customization

All portfolio content is centralized in [lib/content.ts](lib/content.ts) for easy updates:

- **Navigation Links** – Update `navigationLinks`
- **Hero Section** – Modify `heroData`
- **Skills** – Edit `skillGroups`
- **Projects** – Add/update `projects`
- **Experience** – Modify `experienceItems`
- **Contact Info** – Update `contactDetails`

## Deployment

### Deploy on Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project" and select your GitHub repository
4. Vercel auto-detects Next.js and configures it
5. Click "Deploy"

Your site will be live at a Vercel URL. Connect your custom domain anytime.

### Deploy on Other Platforms

- **Netlify**: Connect GitHub, set build command to `npm run build`, publish directory to `.next`
- **Railway**: Push to GitHub, Railway auto-detects Next.js
- **Cloudflare Pages**: Similar Git-based setup with automatic builds

## Performance Optimization

- **Image Optimization** – Next.js Image component for responsive images
- **Code Splitting** – Automatic lazy loading of components
- **Caching** – Static generation where possible
- **CSS-in-JS** – Tailwind CSS for minimal CSS payload

## Browser Support

- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

Feel free to fork and customize for your own portfolio!

## License

MIT – Feel free to use this template for your own portfolio.

## Contact

- **Email**: [vininanthakumar@gmail.com](mailto:vininanthakumar@gmail.com)
- **GitHub**: [ashvininanthakumar](https://github.com/ashvininanthakumar)
- **LinkedIn**: [Ashvini Nanthakumar](https://www.linkedin.com/in/ashvini-nanthakumar-aa36772bb/)

---

Built with ❤️ by Ashvini Nanthakumar
