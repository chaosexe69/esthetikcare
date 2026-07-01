# Esthetik Care — Premium Skin & Aesthetic Clinic

A modern, high-performance web application for **Esthetik Care**, a premium skin and aesthetic clinic in Srinagar led by Dr. Shaista. Built with [Next.js](https://nextjs.org) 16, React 19, TypeScript, and Tailwind CSS 4.

## Features

- **Service Catalog** — Browse and filter treatments (HydraFacial, Laser Hair Removal, PRP Therapy, etc.)
- **Online Booking** — Request appointments via a validated form with email notifications
- **Gallery** — Filterable image grid with lightbox viewer
- **Testimonials** — Auto-scrolling patient reviews carousel
- **FAQ Accordion** — Expandable Q&A sections
- **Responsive Design** — Optimized for mobile (375px), tablet (768px), and desktop (1280px+)
- **SEO Optimized** — Structured data (JSON-LD), Open Graph, Twitter Cards, sitemap
- **Page Transitions** — Smooth animated route transitions via Framer Motion AnimatePresence
- **Dark Mode** — Full dark theme with CSS custom properties

## Tech Stack

| Category          | Technology                                                                 |
| ----------------- | -------------------------------------------------------------------------- |
| **Framework**     | [Next.js](https://nextjs.org) 16 (App Router)                              |
| **Language**      | TypeScript                                                                 |
| **Styling**       | Tailwind CSS 4 + `tw-animate-css` + `shadcn/ui`                           |
| **UI Library**    | [Base UI](https://base-ui.com/) (headless React primitives)                |
| **Animation**     | [Framer Motion](https://motion.dev/) 12                                    |
| **Forms**         | React Hook Form + Zod validation                                           |
| **Email**         | [Resend](https://resend.com) (contact & booking notifications)             |
| **Icons**         | [Lucide React](https://lucide.dev/)                                        |
| **Notifications** | [Sonner](https://sonner.emilkowal.ski/)                                    |
| **Fonts**         | Playfair Display (headings) + Poppins (body) via Google Fonts              |

## Project Structure

```
src/
├── app/
│   ├── about/           # About Dr. Shaista page
│   ├── api/contact/     # Contact & booking form API route
│   ├── book/            # Appointment booking page
│   ├── contact/         # Contact page with map
│   ├── gallery/         # Gallery page (with loading skeleton)
│   ├── services/        # Services listing & detail pages
│   ├── globals.css      # Global styles & CSS variables
│   ├── layout.tsx       # Root layout (Navbar, Footer, PageTransition)
│   ├── not-found.tsx    # Custom 404 page
│   └── page.tsx         # Homepage
├── components/
│   ├── ui/              # shadcn/ui components (button, accordion, dialog, etc.)
│   ├── Navbar.tsx       # Responsive navigation
│   ├── Footer.tsx       # Site footer with contact info
│   ├── Hero.tsx         # Homepage hero with parallax
│   ├── PageTransition.tsx  # Route transition wrapper
│   ├── GalleryLightbox.tsx # Full-screen image viewer
│   ├── GallerySkeleton.tsx  # (built into loading.tsx)
│   └── ...              # Other page-specific components
└── lib/
    ├── constants.ts     # All content, services, gallery data
    ├── resend.ts        # Resend email client
    └── utils.ts         # cn() utility for class merging
```

## Getting Started

### Prerequisites

- **Node.js** 20.x or newer
- **npm**, **pnpm**, or **yarn**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/esthetikcare.git
cd esthetikcare

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your Resend API key (see below)
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
# Required: Resend API key for contact/booking email notifications
# Get one at https://resend.com
RESEND_API_KEY=re_xxxxxxxxxxxx

# Optional: Override the recipient email for contact form submissions
# Defaults to info@esthetikcare.in
CONTACT_EMAIL=your-email@example.com
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Deployment (Vercel)

The recommended deployment platform is [Vercel](https://vercel.com), the creators of Next.js.

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/esthetikcare)

### Manual Deployment

1. Push your code to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel will automatically detect Next.js and configure the build.
4. Add the environment variables in the Vercel dashboard:
   - `RESEND_API_KEY` — Your Resend API key
   - `CONTACT_EMAIL` — (Optional) Email to receive contact form submissions
5. Deploy! Your site will be live at a Vercel subdomain (`your-project.vercel.app`).
6. (Optional) Configure a custom domain in the Vercel dashboard.

### Build Configuration

Vercel uses the following defaults automatically:

| Setting       | Value            |
| ------------- | ---------------- |
| Framework     | Next.js          |
| Build Command | `next build`     |
| Output Dir    | `.next`          |
| Node Version  | 20.x             |

### Post-Deployment

1. **Custom Domain** — Add your domain (e.g., `esthetikcare.in`) in Vercel → Project → Domains.
2. **Resend Domain** — Verify your domain in Resend to send from your own domain instead of `onboarding@resend.dev`.
3. **Google Search Console** — Add your site and verify ownership. Add the verification meta tag to `layout.tsx`.
4. **Google Maps** — The embedded map uses a basic embed. For production, consider using the [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript/overview) for a richer experience.
5. **Analytics** — Consider adding [Vercel Analytics](https://vercel.com/analytics) or Google Analytics 4.

## Image Credits

Images used in this project are from [Unsplash](https://unsplash.com) and are licensed for free use. The Unsplash image URLs are configured in `src/lib/constants.ts` and can be replaced with actual clinic photos.

## License

Private — All rights reserved. Esthetik Care.
