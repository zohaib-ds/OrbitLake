# OrbitLake website

The marketing site for OrbitLake: data platforms on Microsoft Fabric, Databricks and Power BI.

Built with Next.js, Tailwind CSS, Motion (animations) and Lenis (smooth scrolling).

## Change the words

Every piece of text, every service, the FAQ, the architecture diagrams and your links live in one file:

```
src/content/site.ts
```

Edit it, commit, push. You never need to open the components to change copy.

Things to fill in there first:
- `email`: `contact@orbitlake.com`, the address shown on the site and used by the contact form
- `bookingUrl`: a Calendly or Microsoft Bookings link. While it's empty, "Book a call" scrolls to the contact form.
- `founderLinkedin`, `credlyUrl`, `blogUrl`

## Add images

See [`public/images/README.md`](public/images/README.md) for the exact file names and what each photo should be.

## Make the contact form deliver to your inbox

1. Create a free form at https://formspree.io and copy its endpoint (looks like `https://formspree.io/f/abcdwxyz`).
2. On Vercel: Project → Settings → Environment Variables → add `NEXT_PUBLIC_FORM_ENDPOINT` with that value, then redeploy.

Without it, the form opens the visitor's email app with their message filled in.

## Put it online (Vercel, free)

1. Go to https://vercel.com, sign in with GitHub.
2. "Add New → Project", pick the `OrbitLake` repository, press Deploy. No settings to change.
3. Every push to `main` redeploys the site automatically.
4. When you buy `orbitlake.com`, add it under Project → Settings → Domains.

## Run it on your own computer (optional)

Needs Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. While running locally, each missing image shows the file name it's waiting for.

## How the code is organised

```
src/
  content/site.ts            all text and settings
  app/
    layout.tsx               page shell, fonts, smooth scroll, custom cursor
    page.tsx                 the order of sections on the page
    globals.css              colours, type styles, keyframe animations
    icon.svg                 browser tab icon (replace when the logo is ready)
    opengraph-image.tsx      the preview image when the link is shared
  components/
    Nav.tsx                  top bar: hides on scroll down, progress line, mobile menu
    Cursor.tsx               orange dot cursor with a trailing ring (desktop only)
    Magnetic.tsx             buttons that lean toward the pointer
    Stretch.tsx              headings that widen into place as they appear
    ImageSlot.tsx            shows a photo, or a placeholder until it's added
    showcase/                the example screens (pipeline, dashboard, data checks, AI) and their helpers
    sections/
      Hero.tsx               headline + live "nightly refresh" card
      OrbitInstrument.tsx    systems orbiting the lake, sending data into it
      Platforms.tsx          scrolling strip of platform names
      Showcase.tsx           "What we build": animated example screens that stack as you scroll
      Services.tsx           three service tracks with an animated preview per service
      ServiceVisual.tsx      the small looping illustrations for each service
      Architecture.tsx       interactive reference architecture diagrams (dark section)
      Approach.tsx           six steps that slide sideways as you scroll
      Principles.tsx         how client data is handled
      Work.tsx               case studies
      Founder.tsx            about you, certifications, talk
      Faq.tsx, Contact.tsx, Footer.tsx
```

### Why it's built this way

- **One content file.** Copy changes far more often than layout. Keeping words out of the components means you can edit safely without touching any code.
- **Width as the design idea.** The site uses one typeface, Archivo, which can stretch from narrow to wide. Headlines widen into place, names stretch when you point at them, and the footer wordmark reacts letter by letter. One family keeps it mature; the stretching makes it feel alive.
- **Motion explains the business.** Each animation shows what OrbitLake does: systems orbiting and feeding one lake, scattered files merging into one set of numbers, data moving through bronze, silver and gold.
- **Respectful by default.** People whose device asks for reduced motion get a calm version, the site works by keyboard, and everything collapses cleanly on phones.
- **Static and fast.** The whole page is pre-built, so it loads quickly and hosting is free.
