# Prince — Full-Stack Personal Portfolio & Admin Dashboard

A production-ready, full-stack personal portfolio website for **Prince** (Freelance Web Designer & Full-Stack Developer), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Supabase** (PostgreSQL, Auth, Storage, RLS), **React Hook Form + Zod**, and **Lucide React**.

---

## Features

### Public Website
- **Home (`/`)**: Animated purple-accented dark hero (`#09090D`), live availability status, CTAs (*Explore My Work* & *Let's Collaborate*), 3 core services (*UI/UX Design*, *Website Design*, *Website Development*), dynamic featured projects with category filtering, categorized skills, and collaboration CTA.
- **About (`/about`)**: Professional introduction, background & experience, design & development approach, and admin-managed profile image.
- **Projects (`/projects`) & Project Details (`/projects/[slug]`)**: Dynamic database-driven project cards, category filtering, *View Project* links, full case-study detail view, technologies, and live/GitHub URLs.
- **Contact (`/contact`)**: Validated contact form (React Hook Form + Zod) with honeypot spam protection and rate limiting; delivers formatted HTML emails directly to `princejangid4664@gmail.com` via **Nodemailer + Gmail SMTP** (no database required for contact messages).
- **SEO & UX**: Dynamic metadata, custom SVG favicon, loading states, error boundary, custom 404 page, and responsive layouts across desktop, tablet, and mobile.

### Secure Admin Dashboard (`/admin/login` & `/admin/dashboard`)
- **Authentication**: Supabase Auth login (`signInWithPassword`), server-side route protection (`middleware.ts` + `requireAdminSession()`), `admin_users` authorization check, logout, and no public registration.
- **Overview**: Real-time counts for total projects, published projects, total messages, unread messages, recent messages list, and quick actions.
- **Project Management**: Create, edit, delete, publish/draft toggle, cover image upload to Supabase Storage (`portfolio-media`), technologies, categories, and live/GitHub URLs.
- **Message Management**: Read full messages, filter all/unread, mark read/unread, delete messages, and one-click `mailto:` reply.
- **Website Content Management**: Update Hero heading/subtitle, availability status, About section, profile image, contact email, services, skills, and social media links — reflected immediately on the public site.

---

## Project Structure

```text
prince-portfolio/
├── app/
│   ├── about/page.tsx
│   ├── admin/
│   │   ├── dashboard/page.tsx
│   │   └── login/page.tsx
│   ├── api/
│   │   ├── admin/
│   │   │   ├── auth/check/route.ts
│   │   │   ├── messages/[id]/route.ts
│   │   │   ├── profile/route.ts
│   │   │   ├── projects/route.ts
│   │   │   ├── projects/[id]/route.ts
│   │   │   ├── services/route.ts
│   │   │   ├── services/[id]/route.ts
│   │   │   ├── skills/route.ts
│   │   │   ├── skills/[id]/route.ts
│   │   │   ├── social-links/route.ts
│   │   │   ├── social-links/[id]/route.ts
│   │   │   └── upload/route.ts
│   │   └── contact/route.ts
│   ├── contact/page.tsx
│   ├── projects/
│   │   ├── [slug]/page.tsx
│   │   └── page.tsx
│   ├── error.tsx
│   ├── icon.svg
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── admin/
│   │   ├── AdminDashboardClient.tsx
│   │   ├── ContentManager.tsx
│   │   ├── MessagesManager.tsx
│   │   └── ProjectsManager.tsx
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── sections/
│   │   ├── ContactForm.tsx
│   │   ├── CtaSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsShowcase.tsx
│   │   ├── ServicesSection.tsx
│   │   └── SkillsSection.tsx
│   └── ui/
│       └── IconMap.tsx
├── database/
│   ├── schema.sql
│   └── seed.sql
├── lib/
│   ├── supabase/
│   │   ├── admin.ts
│   │   ├── auth.ts
│   │   ├── client.ts
│   │   └── server.ts
│   ├── defaults.ts
│   ├── email.ts
│   ├── queries.ts
│   ├── utils.ts
│   └── validations.ts
├── public/images/
├── styles/globals.css
├── types/database.ts
├── .env.example
├── middleware.ts
└── package.json
```

---

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your credentials:
```bash
cp .env.example .env.local
```

Required variables for Gmail contact delivery:
- `GMAIL_USER=princejangid4664@gmail.com`
- `GMAIL_APP_PASSWORD` — 16-character Google App Password (from Google Account → Security → 2-Step Verification → App passwords)
- `NEXT_PUBLIC_SITE_URL` — Your site URL (e.g. `http://localhost:3000` or production domain)

Optional variables (only needed for the Supabase Admin Dashboard CMS):
- `NEXT_PUBLIC_SUPABASE_URL` — Your Supabase Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Your Supabase `anon` public key
- `SUPABASE_SERVICE_ROLE_KEY` — Your Supabase `service_role` secret key (server-only)

### 3. Supabase Database & Storage Setup
1. Create a new project in [Supabase](https://supabase.com).
2. Open **SQL Editor** in your Supabase dashboard.
3. Run the entire contents of `database/schema.sql`. This creates all tables (`admin_users`, `projects`, `contact_messages`, `profile`, `services`, `skills`, `social_links`), indexes, triggers, Row Level Security (RLS) policies, and the `portfolio-media` storage bucket.
4. Run `database/seed.sql` to populate initial profile, services, skills, social links, and sample projects.

### 4. Create Your First Admin Account
Public registration is disabled. To create your admin user:
1. In Supabase Dashboard, go to **Authentication → Users → Add user → Create new user**.
2. Enter your admin email and password, and copy the created user's **UUID** (`id`).
3. In **SQL Editor**, run:
   ```sql
   INSERT INTO public.admin_users (user_id, email)
   VALUES ('PASTE-USER-UUID-HERE', 'princejangid4664@gmail.com');
   ```
4. Sign in at `/admin/login`.

### 5. Run Locally
```bash
npm run dev
```
Open `http://localhost:3000`.

### 6. Production Deployment (Vercel)
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Add all environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Deploy! Vercel automatically builds and serves the Next.js App Router application.
