# Portfolio

Next.js and Tailwind. The home page opens on a 360 ring of projects you can drag, click or move with the arrow keys.

```bash
npm install
npm run dev    # http://localhost:3000
npm test       # ring maths
npm run build
```

- **Add or edit a project:** `lib/data.ts`, plus a 1200x900 screenshot at `public/projects/<slug>.webp`.
- **Contact details:** `site` in `lib/data.ts`. The WhatsApp link appears once `whatsapp` has a number.
- **Notes:** open `vault/` as an Obsidian vault and use Graph view.
