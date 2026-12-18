taniya-portfolio/
  frontend/   React + Vite + TypeScript website
  backend/    contact form API (Node + Express + MongoDB)

FRONTEND
  cd frontend
  npm install
  npm run dev        (open the address it prints)
  npm run build      (creates dist/, deploy that folder to Netlify or Vercel)

1) Your details: edit frontend/src/config.ts (WhatsApp, phone, email, GitHub, LinkedIn, API_URL)
2) Images (empty frames show until you add them):
   frontend/public/showcase/*.jpg                the 8 animation cards are listed in frontend/src/Showcase.tsx (IMGS); "" = empty frame
   frontend/public/img/projects/roomai.jpg, climateguard.jpg, wanderlust.jpg   project card screenshots (empty until you add them)
   frontend/public/img/hero.jpg                  home background (replace with a bigger mountain image)
3) Logo: replace the Logo component in frontend/src/Layout.tsx with <img src="/img/logo.png" alt="Taniya" height={40} />

BACKEND: see backend/README.md. After deploying, paste its URL into API_URL in config.ts.
Never put a real .env file in frontend/.

NOTE: the 3 images in public/showcase are PLACEHOLDERS (other people's website design shots). Replace them with screenshots of your own projects before you publish the site or show it to clients.
