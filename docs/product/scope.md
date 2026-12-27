# Product Scope

`mirzaianov-com` is the personal portfolio, resume, and technical notes website of Riaz Mirzaianov.

## In Scope

- Five public App Router routes:
  - `/` (Home)
  - `/resume` (Resume sections: info, about, experience, education, skills, languages, courses, contacts)
  - `/projects` (Project showcase)
  - `/courses` (Completed courses)
  - `/notes` and `/notes/[slug]` (Static technical notes authored as MDX files in `content/`)
- Light and dark themes via `next-themes`.
- Responsive layout across desktop and mobile viewports.
- Static prerendering deployed to Vercel with `@vercel/analytics`.

## Out Of Scope

- User accounts, authentication, or backend databases.
- Server-side dynamic user state or CMS integrations beyond repository-tracked `content/*.mdx` files.
- E-commerce or third-party commenting systems.
