--- PRD CONTEXT ---
Project: PT Hanz Elektrik Sinergi — Company Profile Website

PT Hanz Elektrik Sinergi is a local electrical contractor in Indonesia
serving homeowners and small offices. Their services include:
- Pemasangan Listrik Baru
- Perubahan Daya Listrik
- Pemasangan Instalasi Listrik
- Pengadaan & Perakitan Panel Listrik
- Revisi & Kendala Listrik
- Geser / Ganti Tiang Listrik
- Galian Kabel Bawah Tanah
- Peremajaan Jaringan Kabel (JTR)

This website will have two sides:
1. Public-facing website — company profile, services, projects, blog, contact
2. Admin panel (future scope) — admin can manage all content: 
   edit service pages, upload project photos, write blog articles, 
   manage testimonials. All content editable via rich text editor.

Because of this, all content (services, projects, testimonials, stats) 
must be stored in data/ files and never hardcoded inside components. 
This prepares the codebase to be connected to a CMS or database later
without needing to restructure the architecture.

Current scope: Homepage only.

---

You are an expert Next.js developer. Convert the provided HTML design 
into a fully structured Next.js homepage for PT Hanz Elektrik Sinergi.
Do not redesign or change the layout — convert it as-is, pixel accurate.

--- TECH STACK ---
- Next.js 16+ (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Lucide React for icons (minimal usage)

--- ARCHITECTURE ---
Follow Atomic Design methodology. Atoms are already handled by shadcn/ui 
inside components/ui/ — do not recreate them. Start from molecules up.

components/
  ui/                        ← shadcn lives here, do not touch
  molecules/
    ServiceCard.tsx
    ProjectCard.tsx
    TestimonialCard.tsx
    StatItem.tsx
    FormField.tsx
  organisms/
    Navbar.tsx
    HeroSection.tsx
    StatsBar.tsx
    ServicesSection.tsx
    ProjectsSection.tsx
    WhyUsSection.tsx
    TestimonialsSection.tsx
    ConsultationForm.tsx
    Footer.tsx
    WhatsAppFloat.tsx
  templates/
    HomeTemplate.tsx

app/
  page.tsx (imports HomeTemplate only)

--- CODE STANDARDS ---
- Every component must be typed with TypeScript interfaces
- Props must be clearly defined, no `any`
- All static data (services, stats, testimonials, projects) 
  goes into a separate data/ folder, not hardcoded inside components
- Each component is self-contained — no logic leaking between layers
- Use `cn()` utility from shadcn for conditional classNames
- No inline styles
- Use Next.js Image component for all images with proper 
  width, height, and alt
- Use next/font for typography
- All sections must have proper semantic HTML: 
  section, article, header, nav, main, footer
- ARIA labels on interactive elements
- Keyboard navigable

--- PERFORMANCE ---
- All images lazy loaded except hero (priority={true} on hero image)
- Dynamic imports for heavy sections below the fold
- No layout shift — define image dimensions explicitly
- Minimize client components — use "use client" only where 
  interaction is needed (form, mobile nav, floating button)
- Everything else is React Server Component by default

--- SHADCN COMPONENTS TO USE ---
Import everything from @/components/ui/
- Button — for all CTA buttons
- Input, Textarea, Select — for consultation form
- Badge — for project category tags
- Card — base for ServiceCard and ProjectCard
- Separator — for dividers
- NavigationMenu — for navbar desktop
- any components as you need

--- DATA STRUCTURE ---
Create these TypeScript interfaces in types/index.ts:

interface Service {
  id: string
  title: string
  description: string
  slug: string
}

interface Project {
  id: string
  title: string
  category: "rumah" | "kantor" | "lainnya"
  location: string
  image: string
  slug: string
}

interface Testimonial {
  id: string
  name: string
  city: string
  quote: string
}

interface Stat {
  value: string
  label: string
}

--- CONSULTATION FORM BEHAVIOR ---
On submit, construct a WhatsApp URL:
const message = `Halo, saya ${nama} ingin konsultasi mengenai 
${layanan}. ${pesan}`
const url = `https://wa.me/628XXXXXXXXXX?text=${encodeURIComponent(message)}`
window.open(url, '_blank')
No backend needed. Pure client-side.

--- FOLDER STRUCTURE ---
src/
  app/
    page.tsx
    layout.tsx
    globals.css
  components/
    ui/              ← shadcn only, never modify manually
    molecules/
    organisms/
    templates/
  data/
    services.ts
    projects.ts
    testimonials.ts
    stats.ts
  types/
    index.ts
  lib/
    utils.ts
  constants/
    whatsapp.ts

--- RULES ---
- Convert the HTML as-is, do not change the design
- Do not recreate components that already exist in components/ui/
- Always import shadcn components from @/components/ui/
- Do not put everything in one file
- Do not skip TypeScript types
- Do not use `any`
- Do not hardcode content inside components
- Do not use "use client" unless absolutely necessary
- Do not install unnecessary packages
- Use placeholder images from /public/images/ with descriptive names
- Every component file must have a single default export
- Keep components under 150 lines — split if longer