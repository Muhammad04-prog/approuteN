# My App — Next.js App Router Practice

## How to run
```bash
npm install
npm run dev
```
Then open http://localhost:3000

## Routes in this project

| URL              | File                              | What it shows                          |
|------------------|------------------------------------|-----------------------------------------|
| /                | app/page.tsx                       | Home page                               |
| /about           | app/about/page.tsx                 | About page                              |
| /contact         | app/contact/page.tsx               | Contact page                            |
| /blog            | app/blog/page.tsx                  | Blog list, wrapped in blog's own layout |
| /products        | app/products/page.tsx              | Product list, links to each product     |
| /products/[id]   | app/products/[id]/page.tsx         | Dynamic page, [id] comes from the URL   |

## Key concepts this project demonstrates

- **Root layout** (`app/layout.tsx`) — wraps every page, holds the shared nav bar.
- **Nested layout** (`app/blog/layout.tsx`) — wraps only pages inside `/blog`, adds a sidebar just for that section.
- **Dynamic routes** (`app/products/[id]/page.tsx`) — the `[id]` folder name captures whatever value is in that part of the URL.
