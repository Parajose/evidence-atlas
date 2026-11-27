# EvidenceAtlas: Complete Deployment, Hosting & Google SEO Guide

This guide covers everything required to deploy EvidenceAtlas to the public web so that anyone in the world can search, use, and discover the platform via Google.

---

## 1. Option A: 1-Click Free Hosting via GitHub Pages (Fastest)

Because EvidenceAtlas is built as an ultra-fast, zero-build Single Page Application with embedded offline resilience and direct client-side OpenAlex API integration, you can host it directly on **GitHub Pages** for free.

### Step-by-Step Instructions:
1. Open your repository on GitHub: **[https://github.com/Parajose/evidence-atlas](https://github.com/Parajose/evidence-atlas)**.
2. Go to **Settings** (tab at the top right of the repo).
3. In the left navigation menu, click **Pages**.
4. Under **"Build and deployment" > Source**, select **"Deploy from a branch"**.
5. Under **Branch**, select `main` and folder `/ (root)`. Click **Save**.
6. Wait 60 seconds. GitHub will display:
   > **"Your site is live at https://parajose.github.io/evidence-atlas/"**

Your site is now publicly accessible to anyone worldwide with full HTTPS encryption!

---

## 2. Option B: Cloud Hosting via Vercel or Netlify (Custom Domains)

If you want a custom domain (such as `evidenceatlas.org` or `evidence-atlas.vercel.app`), both Vercel and Netlify offer automated deployments directly from your GitHub repository.

### Deploying to Vercel:
1. Go to **[vercel.com](https://vercel.com)** and sign in with your GitHub account (**Parajose**).
2. Click **"Add New Project"** and select **`evidence-atlas`**.
3. Vercel will automatically detect `vercel.json` (already pre-configured in the repository).
4. Click **Deploy**. In under 30 seconds, your site is live at `https://evidence-atlas.vercel.app`.
5. *(Optional)* Under **Project Settings > Domains**, enter your custom domain (e.g. `evidenceatlas.org`) and add the CNAME record at your domain registrar.

### Deploying to Netlify:
1. Go to **[netlify.com](https://netlify.com)** and sign in with GitHub.
2. Click **"Add new site" > "Import an existing project"** and select `Parajose/evidence-atlas`.
3. Netlify will read `netlify.toml` automatically. Click **"Deploy site"**.

---

## 3. How to Make EvidenceAtlas Visible on Google Search (SEO & Indexing)

To ensure someone searching *"EvidenceAtlas"*, *"evidence conflict radar"*, or *"scholarly synthesis tool"* finds your website on Google:

### Step 1: Submit to Google Search Console
1. Go to **[Google Search Console](https://search.google.com/search-console)** and sign in with your Google account.
2. Click **"Add Property"** and enter your URL:
   `https://parajose.github.io/evidence-atlas/` (or your custom domain).
3. If using GitHub Pages, verify ownership via the HTML tag method or DNS record.
4. In the left sidebar, click **"Sitemaps"**.
5. Submit your sitemap URL:
   ```
   https://parajose.github.io/evidence-atlas/src/client/sitemap.xml
   ```
6. Click **Submit**. Googlebot will crawl and index your pages within 24 to 72 hours.

### Step 2: Pre-Configured SEO Features in EvidenceAtlas
The repository already includes:
- **Schema.org Structured Data**: Pre-configured `WebApplication` JSON-LD metadata identifying **Joseph Tetteh (Parajose)** as the author and detailing features and pricing.
- **OpenGraph & Twitter Cards**: High-visibility preview cards for LinkedIn, Twitter, and Reddit shares.
- **Canonical URLs and Sitemap**: Automatically routes search spiders to key application landmarks.
- **Robots.txt**: Pre-configured to allow full Googlebot crawling.

---

## 4. Live API Key Integrations

EvidenceAtlas includes an in-app **"⚙ APIs"** settings button in the top navigation bar:
- **OpenAlex API**: Add your email to join the free polite pool for higher rate limits.
- **Semantic Scholar API**: Add a free API key for citation graphs.
- **Google Gemini API**: Add a key from [aistudio.google.com](https://aistudio.google.com/) for live generative evidence synthesis.
- Keys are saved locally in the researcher's browser (`localStorage`) with zero third-party tracking.
