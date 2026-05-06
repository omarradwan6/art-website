# Technical Specification Document

## Artist Portfolio Website

## 1. Project Overview

The project is a static artist portfolio website built with **Next.js**, **TypeScript**, and **npm**. The website will showcase selected realistic, melancholic, and existential drawings, provide an artist bio, and allow visitors to contact the artist through a contact form.

The website will not require authentication, user accounts, admin panels, or a database. Artwork content will be maintained manually in code, and images will be stored directly inside the project.

The visual direction should be minimal, atmospheric, quiet, and image-focused, with a darker tone suitable for melancholic and existential realistic drawings. The reference website, Amaya Gurpide’s portfolio, uses a simple artist-site structure with pages such as selected work, bio, prints, and contact, which supports a clean portfolio-style navigation model. [AMAYA GURPIDE][1] [CHELSEA BARD][6]

---

## 2. Technology Stack

### Core

- **Framework:** Next.js
- **Language:** TypeScript
- **Package manager:** npm
- **Styling:** CSS Modules, Tailwind CSS, or plain global CSS
- **Hosting:** Vercel recommended
- **Image storage:** Local project files under `/public`
- **Content storage:** Local TypeScript data file
- **Email service:** Resend recommended
- **Spam protection:** Honeypot field, plus optional rate limiting

Next.js is suitable here because it supports the App Router, static pages, layouts, optimized images, metadata, and server-side route handlers where needed. The App Router is the newer routing model in Next.js and supports layouts, navigation, server components, and client components. [Next.js][2]

---

## 3. Website Pages

### 3.1 Home Page

**Route:** `/`

Purpose: introduce the artist’s atmosphere, tone, and selected visual identity.

Content:

- Artist name
- Short poetic/artist statement
- Featured artwork image
- Link to selected work
- Optional short intro paragraph

Suggested mood:

- Dark neutral background
- Large artwork preview
- Minimal text
- Slow, quiet visual rhythm
- No overly decorative UI

Example content structure:

```txt
[Full or large artwork image]

Omar Radwan

Realistic drawings exploring solitude, presence, and the existential weight of the human figure.

[View Selected Work]
```

---

### 3.2 Selected Work Page

**Route:** `/selected-work`

Purpose: display all selected drawings.

Content:

- Grid or masonry-style gallery
- Each artwork card shows:
  - Image
  - Title
  - Year
  - Medium

- Clicking an artwork opens the artwork detail page

No category filtering is required.

Recommended behavior:

- Use a restrained grid
- Avoid heavy hover effects
- Keep artwork dominant
- Use subtle transitions only

---

### 3.3 Artwork Detail Page

**Route:** `/selected-work/[slug]`

Purpose: show a single artwork with full details.

Each artwork should include:

- Title
- Year
- Medium
- Size
- Description
- Availability
- Large image
- Previous/next artwork navigation, optional

Example fields:

```ts
{
  slug: "seated-figure-study",
  title: "Seated Figure Study",
  year: "2025",
  medium: "Graphite on paper",
  size: "42 × 59 cm",
  description: "A quiet study of isolation and inward attention.",
  availability: "Available",
  image: "/artworks/seated-figure-study.jpg"
}
```

---

### 3.4 Bio Page

**Route:** `/bio`

Purpose: introduce the artist.

Content:

- Artist portrait, optional
- Short biography
- Artistic influences
- Statement about themes and process
- Optional CV-style section later

Suggested structure:

```txt
Omar Radwan is a Cairo-based artist working primarily in graphite and pastel. His work explores the human figure as a site of solitude, silence, and existential tension.

His drawings are realistic but not hyper-realistic, often focusing on quiet, suspended human moments.
```

---

### 3.5 Contact Page

**Route:** `/contact`

Purpose: allow visitors to send an email to the artist.

Fields:

- Name
- Email
- Subject
- Message
- Hidden honeypot field for spam prevention
- Submit button
- Success/error message

The form should send an email directly to your own email address. Since Next.js App Router supports Route Handlers inside the `app` directory, the contact form can submit to an internal route such as `/api/contact`. Route Handlers are designed for custom request handling using standard Web Request and Response APIs. [Next.js][3]

Recommended email provider: **Resend**, because it has official Next.js documentation and a straightforward developer workflow for sending emails from a Next.js app. [Resend][4]

---

## 4. Recommended Architecture

```txt
art-portfolio/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts
│   ├── bio/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── selected-work/
│   │   ├── [slug]/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ArtworkCard.tsx
│   ├── ArtworkGrid.tsx
│   └── ContactForm.tsx
│
├── data/
│   └── artworks.ts
│
├── public/
│   ├── artworks/
│   │   ├── artwork-1.jpg
│   │   ├── artwork-2.jpg
│   │   └── artwork-3.jpg
│   └── images/
│       └── artist-portrait.jpg
│
├── styles/
│   └── optional-extra-styles.css
│
├── package.json
├── tsconfig.json
└── next.config.ts
```

---

## 5. Data Model

Artwork data should be stored manually in a TypeScript file.

### `data/artworks.ts`

```ts
export type Artwork = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  size: string;
  description: string;
  availability: "Available" | "Sold" | "Not for sale";
  image: string;
};

export const artworks: Artwork[] = [
  {
    slug: "seated-figure-study",
    title: "Seated Figure Study",
    year: "2025",
    medium: "Graphite on paper",
    size: "42 × 59 cm",
    description: "A quiet study of isolation and inward attention.",
    availability: "Available",
    image: "/artworks/seated-figure-study.jpg",
  },
];
```

This is the best fit for your current scope. With only 10–20 drawings and manual updates, a database would be unnecessary complexity.

---

## 6. Image Strategy

Images will be stored inside:

```txt
/public/artworks
```

Use Next.js `Image` component for optimized loading.

Recommended image preparation:

- Use `.jpg` or `.webp`
- Keep high-quality versions, but compress them
- Use consistent naming:
  - `seated-figure-study.jpg`
  - `standing-man.jpg`
  - `figure-in-shadow.jpg`

- Avoid spaces in filenames
- Use lowercase and hyphens

Suggested image dimensions:

- Gallery thumbnails: around `1200px` wide
- Detail page images: around `1800–2400px` wide if quality matters
- Compress before adding to project

Because the images are local and few in number, this approach is simple, free, reliable, and easy to deploy.

---

## 7. Contact Form Technical Design

### Recommended approach

Use:

- Client component for the form
- `app/api/contact/route.ts` for sending email
- Resend for email delivery
- Honeypot spam protection
- Basic validation

### Form fields

```ts
type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot field
};
```

The `website` field should be hidden from real users. Bots may fill it. If it has a value, reject the submission silently.

### Environment variables

```env
RESEND_API_KEY=
CONTACT_EMAIL=
```

### Validation rules

- Name is required
- Email is required and must be valid
- Subject is required
- Message is required
- Message should have a maximum length, for example 2000 characters
- Honeypot field must be empty

Optional later improvement:

- Add rate limiting
- Add Turnstile or reCAPTCHA if spam becomes a problem

For your case, start with a honeypot. It is simpler and does not damage the visual experience.

---

## 8. Design Direction

The site should feel:

- Quiet
- Minimal
- Dark
- Reflective
- Spacious
- Image-led
- Mature rather than trendy

### Suggested palette

```txt
Background: #0f0f0e
Surface:    #181716
Text main:  #e7e0d6
Text muted: #9f978c
Border:     #2b2926
Accent:     #b8a88a
```

### Typography

Recommended style:

- Elegant serif for artist name/headings
- Clean sans-serif for body/navigation

Possible font pairing:

- Heading: Cormorant Garamond, Playfair Display, or Libre Baskerville
- Body: Inter, Source Sans 3, or Geist

### Layout principles

- Large negative space
- Artwork should breathe
- Avoid card-heavy commercial design
- No bright colors
- No aggressive animations
- Minimal navigation

### Navigation

```txt
Home
Selected Work
Bio
Contact
```

Optional footer:

```txt
© 2026 Omar Radwan
Instagram / Email
```

---

## 9. SEO and Metadata

Each page should have metadata.

Example:

```ts
export const metadata = {
  title: "Omar Radwan | Artist",
  description:
    "Realistic drawings exploring solitude, melancholy, and existential presence.",
};
```

Artwork detail pages should generate dynamic metadata based on artwork title and description.

Recommended SEO items:

- Page titles
- Meta descriptions
- Open Graph image
- Sitemap
- Robots file
- Descriptive alt text for images

Example alt text:

```txt
Graphite drawing titled Seated Figure Study by Omar Radwan.
```

---

## 10. Accessibility Requirements

The site should include:

- Semantic HTML
- Keyboard-accessible navigation
- Clear focus states
- Proper image alt text
- Form labels
- Error messages connected to fields
- Sufficient text contrast

Even with an atmospheric dark design, readability should not be sacrificed.

---

## 11. Performance Requirements

Target:

- Fast static page loading
- Optimized images
- Minimal JavaScript
- No CMS or database calls
- No authentication overhead

Recommended practices:

- Use server components by default
- Use client components only where needed, mainly the contact form
- Use `next/image`
- Keep animations subtle and lightweight
- Avoid large libraries unless necessary

---

## 12. Deployment

Recommended deployment: **Vercel**

Reasons:

- Excellent Next.js support
- Simple environment variable setup
- Free tier suitable for this project
- Easy custom domain setup
- Good static-site performance

Deployment requirements:

```env
RESEND_API_KEY
CONTACT_EMAIL
```

Optional:

```env
NEXT_PUBLIC_SITE_URL
```

---

## 13. Implementation Phases

### Phase 1: Project setup

- Create Next.js project with TypeScript and npm
- Set up folder structure
- Add global styles
- Add layout, header, and footer

Command:

```bash
npx create-next-app@latest art-portfolio
```

Select:

```txt
TypeScript: Yes
ESLint: Yes
App Router: Yes
src directory: Optional
Tailwind: Optional, but recommended
npm: Yes
```

Next.js provides a CLI setup flow through `create-next-app`, including TypeScript and common project configuration options. [Next.js][5]

---

### Phase 2: Artwork data and gallery

- Add artwork images to `/public/artworks`
- Create `data/artworks.ts`
- Build selected work page
- Build artwork detail page
- Add previous/next navigation if desired

---

### Phase 3: Design system

- Define colors
- Define typography
- Create reusable layout components
- Create artwork grid
- Create artwork detail layout
- Refine responsive design

---

### Phase 4: Contact form

- Build contact page
- Build contact form component
- Add validation
- Add honeypot spam prevention
- Create `/api/contact/route.ts`
- Integrate Resend
- Test success/error states

---

### Phase 5: Final polish

- Add SEO metadata
- Add favicon
- Add Open Graph image
- Add sitemap
- Test mobile layout
- Test form delivery
- Compress artwork images
- Deploy to Vercel

---

## 14. Recommended Dependencies

Minimal version:

```bash
npm install resend
```

Optional:

```bash
npm install zod
```

Use `zod` if you want clean server-side validation for the contact form.

Optional animation:

```bash
npm install framer-motion
```

But I would not add animation at first. For this website, restraint is better.

---

## 15. Key Technical Decisions

| Area            | Decision                        |
| --------------- | ------------------------------- |
| Framework       | Next.js                         |
| Language        | TypeScript                      |
| Package manager | npm                             |
| Authentication  | None                            |
| Database        | None                            |
| Image storage   | Local `/public/artworks` folder |
| Artwork content | Local TypeScript data file      |
| Contact form    | Next.js Route Handler           |
| Email provider  | Resend                          |
| Spam protection | Honeypot field first            |
| Design style    | Dark, minimal, atmospheric      |
| Deployment      | Vercel                          |

---

## 16. Final Recommendation

Build this as a **static artist portfolio with one small server-side function for email sending**.

Do **not** add a database, CMS, authentication, or admin panel yet. For 10–20 artworks, manual data in code is cleaner, faster, cheaper, and easier to maintain.

The best architecture is:

```txt
Next.js App Router
+ TypeScript
+ Local artwork images
+ Local artwork metadata
+ Resend contact API route
+ Dark atmospheric visual design
+ Vercel deployment
```

This gives you a professional portfolio without overengineering it.

---

## References

[1]: https://amayagurpide.com "Amaya Gurpide"
[2]: https://nextjs.org/docs/app "Next.js Docs: App Router"
[3]: https://nextjs.org/docs/app/getting-started/route-handlers "Getting Started: Route Handlers"
[4]: https://resend.com/docs/send-with-nextjs "Send emails with Next.js"
[5]: https://nextjs.org/docs/app/getting-started/installation "Getting Started: Installation"
[6]: https://www.chelseabard.com/ "Chelsea Bard"
