# Seetha Ramanjaneya Recycling — website

Static website for **Seetha Ramanjaneya Recycling**, Anupalem, Palnadu Dt., Andhra Pradesh.
Plain HTML, CSS and JavaScript: no build step, no frameworks, works on any static host.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `materials.html` | Materials catalogue + rate card request |
| `sourcing.html` | Material Sourcing (pickups from suppliers) |
| `epr.html` | Plastic EPR Solutions |
| `about.html` | About Us, track record, how we work |
| `contact.html` | Contact + enquiry form |
| `assets/` | Logo, hero image, `site.css`, `site.js` |

## Publish on GitHub Pages

1. Create a new repository on GitHub (for example `srr-website`). Keep it **Public**.
2. Upload everything in this folder (or `git push` it; see below).
3. In the repository go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. After a minute the site is live at `https://<your-username>.github.io/srr-website/`.

### Using your own domain (for example `srrecycling.in`)

1. In **Settings → Pages → Custom domain**, enter your domain and save (GitHub creates a `CNAME` file).
2. At your domain provider, add DNS records:
   - For `www`: a **CNAME** record pointing to `<your-username>.github.io`
   - For the bare domain: **A** records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Back in Settings → Pages, tick **Enforce HTTPS** once it is available.

### Push with git

```bash
git remote add origin https://github.com/<your-username>/srr-website.git
git branch -M main
git push -u origin main
```

## Enquiry forms

The forms send the enquiry to **WhatsApp +91 88855 59456** (pre-filled message). GitHub Pages cannot
receive form submissions by itself. To also receive enquiries by email, connect a form service such as
Formspree, Web3Forms or Google Forms and post the form fields to it from `assets/site.js`
(the `qf-submit` case).

## Editing common things

- **Phone number:** search for `918885559456` and `88855 59456` across all files.
- **Numbers on the About page** (years, tonnes, partners): edit the `data-count` values in `about.html`.
- **EPR page wording:** `epr.html` uses "EPR-ready" wording. Once you are registered as a Plastic Waste
  Processor on CPCB's EPR portal, update the hero and status text there.
- **Header and footer** are repeated in every page; change all six files when you edit them.
- **Phones and tablets** (up to 1100 px wide) show a menu button instead of the full menu; see `assets/site.css`.

Stock fonts: Plus Jakarta Sans and Inter from Google Fonts.
