# The Remnant Collective — theremnantcollective.org

A fast, static website built with [Astro](https://astro.build). It's hosted on Netlify, which also handles the forms.

## Editing the site

Almost everything you'll want to change is in **`src/data/site.ts`**:

| What | Where in `site.ts` |
| --- | --- |
| Events and calendar | `events` (past dates hide themselves) |
| Skool link, member count, social links | `links` |
| Giving (Givebutter link, amounts, "what your gift does") | `giving` |
| Contact email, location, nonprofit wording | `site` |

### Adding photos
Drop images into `public/photos/` using these exact names (`.jpg`, `.png` or `.webp`):

`heroMain` · `heroSmall` · `stephanie` · `kimberly` · `sipSelah1` · `sipSelah2` · `housefire1` · `calledToBuild1`

For example, `public/photos/stephanie.jpg`. The labeled placeholder is replaced automatically. Aim for about 2000px on the long side, under 500 KB.

Logos live in `public/logos/`. Replace them with full-resolution originals when you have them, keeping the same file names.

## Pages
`/` · `/about` · `/gatherings` · `/gatherings/sip-and-selah` · `/gatherings/housefires` · `/gatherings/called-to-build` · `/community` · `/stories` · `/host` · `/give` · `/partner` · `/contact` · `/join`

## Run it locally
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Launch checklist
1. **Netlify:** Add new site → Import from GitHub → pick this repo. The build settings come from `netlify.toml`.
2. **Forms:** Netlify → Site → Forms → enable form detection, then add an email notification to stephanie@theremnantleadership.com. These forms are covered: host-housefire, housefire-guest, called-to-build, partner, contact, story, newsletter.
3. **Domain (Network Solutions):** Netlify → Domain management → add `theremnantcollective.org`. Then, in Network Solutions → Advanced DNS:
   - `A` record `@` → `75.2.60.5`
   - `CNAME` `www` → `<your-site>.netlify.app`

   Netlify issues the HTTPS certificate automatically.
4. **Giving:** create the Givebutter campaign and paste its link into `giving.campaignUrl`.
5. **Before going live:** replace the sample events, add photos, confirm the 501(c)(3) wording, and set the Eventbrite organizer link.
