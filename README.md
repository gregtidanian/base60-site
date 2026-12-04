# base60.tech

The base60.tech website. It's a static site built with [Astro](https://astro.build) and hosted free on GitHub Pages. It rebuilds every time you push, and every morning so new Substack articles appear on their own.

## Run it locally

```bash
npm install
npm run dev        # opens http://localhost:4321
```

## Before going live: switch on the contact form

The contact form sends enquiries to your email through [Web3Forms](https://web3forms.com) (free, no account needed).

1. Go to web3forms.com, enter `greg@base60.tech` and request an access key. It arrives by email.
2. Paste it into `web3formsKey` in `src/site.ts`.

The key is safe to have in public code: it can only send messages to your inbox. Until it's set, the form shows an error message pointing people to your email address.

## Common changes

**Contact details and links** live in `src/site.ts`.

**Case studies** live in `src/content/work/`, one folder per project:

```
src/content/work/obscura/
  index.md      ← the copy, plus details at the top (title, summary, services, images…)
  cover.jpg     ← cover photo
  sketches.jpg  ← extra photos
```

The details at the top of each `index.md` control the images:

```yaml
cover: ./cover.jpg
coverAlt: Describe the photo for screen readers
coverPosition: 50% 75%   # optional: which part to keep when cropped (left-right, top-bottom)
gallery:
  - src: ./sketches.jpg
    alt: Describe the photo
    caption: Shown under the photo
videos:
  - src: /media/obscura/prototype-running.mp4
    poster: /media/obscura/prototype-running.jpg
    alt: Describe the video
    caption: Shown under the video
```

Photos are resized and compressed automatically, so full-size images are fine. Before adding a photo, check nothing private is visible on any screens in it.

**Videos** go in `public/media/<project>/`. Keep them short, silent and small. This command turns a phone video into a loop of about 1MB plus a poster image (it needs [ffmpeg](https://ffmpeg.org)):

```bash
ffmpeg -i input.mov -t 10 -an -vf "scale=-2:960,fps=30" -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -movflags +faststart public/media/project/name.mp4
ffmpeg -ss 0.5 -i public/media/project/name.mp4 -frames:v 1 -q:v 4 public/media/project/name.jpg
```

Keep original, full-size video files out of the repository. GitHub rejects files over 100MB.

To **add a new project**, copy an existing folder, rename it (the folder name becomes the address, e.g. `/work/new-project/`) and edit `index.md`. The `order` number sets where it appears. Set `draft: true` to hide a project without deleting it.

## Articles

Articles come from `gregtidanian.substack.com/feed` each time the site builds. Every article gets its own page on base60.tech, with its title, cover, subtitle and opening paragraphs, and a button to read the rest on Substack. Search engines are pointed at the Substack version as the original.

Substack's feed only includes your most recent articles (around 20), so older ones drop off the site as you publish more.

Substack sometimes blocks requests from GitHub's servers, so a saved copy of the feed lives in `src/data/substack-feed.xml`. If the live feed can't be reached during a build, the site uses the saved copy. Running `npm run dev` or `npm run build` on your own computer refreshes the copy; commit and push it afterwards. To refresh it without Node installed:

```bash
curl -fsSL -A "Mozilla/5.0" https://gregtidanian.substack.com/feed -o src/data/substack-feed.xml
```

## Going live (one-time setup)

1. **Contact form:** add your Web3Forms key to `src/site.ts` (see above).
2. **GitHub:** create a new **public** repository called `base60-site`, leaving it empty (no README or licence), and push this folder to it:
   ```bash
   cd base60-site
   git init
   git add .
   git commit -m "First version of base60.tech"
   git branch -M main
   git remote add origin https://github.com/<your-username>/base60-site.git
   git push -u origin main
   ```
3. **Turn on Pages:** in the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**. Then go to **Actions → Build and deploy → Run workflow** and wait for both jobs to go green.
4. **Custom domain:** in **Settings → Pages → Custom domain**, enter `base60.tech` and save. It will show a DNS warning until the next step is done.
5. **DNS at your domain registrar:** change only the records for the website. Leave every MX and TXT record alone, because those run greg@base60.tech.
   - Delete the existing `A` or `CNAME` records for `@` (sometimes shown as the bare domain) and `www` that point at Carrd.
   - Add four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Add a `CNAME` record for `www` pointing to `<your-username>.github.io`
6. **HTTPS:** once **Settings → Pages** shows the DNS check has passed (minutes to a few hours), tick **Enforce HTTPS**.
7. **Check, then cancel Carrd:** send yourself a message through the contact form, click through every page, then cancel the Carrd plan.

## Rebuilding by hand

Any push to `main` rebuilds the site. To rebuild without changing anything (e.g. straight after publishing on Substack): GitHub → **Actions** → **Build and deploy** → **Run workflow**.

## Keeping things private

The repository is public, so anyone can read it, including its history. Projects marked `draft: true` are hidden on the site but visible in the code, and anything committed then deleted can still be found in the history. Only commit work and images that clients have cleared.
