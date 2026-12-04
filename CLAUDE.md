# The Remnant Collective website: project context

This is the website for **The Remnant Collective** (theremnantcollective.org), a Christian women's ministry founded by **Stephanie Roberts**. Kevin, her husband, is building it with Claude. This file holds the decisions and history from the first build session. Read the README for how the site is edited, and for the launch checklist.

## The ministry
- Tagline: "Faith. Healing. Leadership. Abundance."
- Gatherings:
  - **Sip & Selah**: a networking morning for Christian women, especially those in marketplace ministry. It includes coffee and pastries, worship and a mini workshop. It is free. Past venue: New River Church.
  - **Housefires**: just launched. In-home gatherings hosted by Collective women: Bible studies, prayer nights, paint nights, pajama parties, holiday celebrations, game nights. Hosting enquiries go to stephanie@theremnantleadership.com.
  - **Called to Build**: a summer series for women building what God called them to build.
- **Online community:** free on Skool at https://www.skool.com/theremnantleader (about 435 members). Its journey is healing → alignment → activation.
- **Featured "fruit" story:** Kimberly Rodriguez, a founding member, built RAID (https://weareraid.org). It is the example of what we want women inspired to build.
- **Stephanie's other site:** https://www.theremnantleadership.com. It has her bio, her book, The Leader's Inner Revival podcast, and the vendor/sponsor tiers used on /partner.
- **Location:** San Antonio, FL.

## Tech decisions (already made)
- Astro static site. All editable content is in `src/data/site.ts`.
- Hosting: Netlify, with Netlify Forms. The domain is registered with **Network Solutions**, and the DNS steps are in the README.
- Giving: the **Givebutter** link is a placeholder until the real campaign exists. 501(c)(3) status is unconfirmed, but the site is shown as if it is set up.
- Fonts are self-hosted: Anton (display), Yellowtail (neon script accent), DM Sans (body) and Fraunces italic (quotes and Bible verses).
- Brand colors: ink `#110d10`, cream `#fbf7f2`, hot pink `#e6157a`, gold `#c49a3f`. The pink script with a glow echoes the neon "Collective" logo.
- Design rule: no AI slop. That means no emoji icons, no generic gradients, no stock filler copy. Use her real words wherever possible.

## Status
**Done:** all 15 pages built and checked on desktop and mobile (no console errors, no horizontal overflow). Also done: forms, the donate widget, the social share image, the icons and the sitemap.

**Next step, in a local session:** photos. Kevin's photos and B-roll (videos) are in `~/Desktop/The Collective`, and there are a lot of them.
1. Pull still frames from the videos with ffmpeg, make contact sheets, and shortlist the best images for each photo slot. The slots are in the README and in `photos` in `site.ts`: heroMain, heroSmall, stephanie, kimberly, sipSelah1, sipSelah2, housefire1, calledToBuild1, plus gathering1–3, which are spare.
2. Favor warm, real moments, good light and visible faces. **Show Kevin the shortlist before changing anything.**
3. Export the approved picks at about 2000px and under 500 KB into `public/photos/<slot>.jpg`. The Photo component picks them up automatically. Never commit raw videos or originals to the repo.
4. Optional: suggest 10–15 seconds of B-roll for a muted, compressed hero video loop on the home page (under about 4 MB, with a poster image, and respecting prefers-reduced-motion).
5. Replace the low-resolution logos in `public/logos/` with the originals from the folder. Keep the same file names.

**Still waiting on Kevin or Stephanie:**
- Real event dates. The current events are SAMPLES.
- Her Eventbrite organizer URL. `links.eventbrite` is a placeholder.
- The Givebutter campaign URL, and confirmation of 501(c)(3) status.
- Her book title. The site just says "Get her book" and links to her Amazon listing.

**Drafted copy that Stephanie must confirm:**
- The founder bio (on /about, with a short version on Home).
- Called to Build's four sessions (Hear it / Heal it / Plan it / Launch it).
- The Housefire host promises: 6–15 women, a reply within a week, a host guide.
- The giving impact amounts and the "Table Keeper" name for monthly givers.

**After the photos:** deploy on Netlify, enable form notifications to Stephanie's email, set up DNS at Network Solutions, and swap in the Givebutter link.
