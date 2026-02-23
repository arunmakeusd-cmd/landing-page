# Hosting ReviveFlow AI & Connecting Your GoDaddy Domain

This guide walks you through **free hosting** and **pointing your GoDaddy domain** to your site. We recommend **Netlify** (easiest) or **GitHub Pages**.

---

## Option A: Netlify (recommended — no code required)

Netlify offers free static hosting with a custom domain and free SSL.

### Step 1: Deploy your site to Netlify

1. Go to [netlify.com](https://www.netlify.com) and sign up (free account — email or GitHub).
2. In the Netlify dashboard, click **“Add new site”** → **“Deploy manually”**.
3. **Drag and drop** your entire `landingPage` folder (the one containing `index.html`, `styles.css`, `script.js`) into the upload area.
4. Wait for the deploy to finish. Netlify will give you a URL like `https://random-name-12345.netlify.app`. Your site is live.

### Step 2: Add your custom domain in Netlify

1. In Netlify, open your site → **Domain settings** (or **“Set up a custom domain”**).
2. Click **“Add custom domain”** or **“Add domain”**.
3. Enter your domain (e.g. `reviveflow.ai` or `www.reviveflow.ai`).
4. If Netlify asks whether you want both root and www, choose what you prefer (e.g. “Use both” so both `reviveflow.ai` and `www.reviveflow.ai` work).

### Step 3: Point your GoDaddy domain to Netlify

You have two ways: **update DNS at GoDaddy** (keep domain at GoDaddy) or **switch to Netlify DNS** (optional). Below is the standard way — **keep your domain at GoDaddy** and only change DNS records.

1. Log in at [godaddy.com](https://www.godaddy.com) → **My Products**.
2. Find your domain and click **DNS** (or **Manage DNS**).
3. In Netlify, go to **Domain settings** → **Options** → **Configure DNS** (or the instructions Netlify shows for your domain). Netlify will show you what to add.

**What to add at GoDaddy:**

- **If you want people to use `www.yourdomain.com`:**
  - **Type:** `CNAME`  
  - **Name:** `www`  
  - **Value:** `random-name-12345.netlify.app` (replace with *your* Netlify site URL from Step 1, without `https://`).  
  - **TTL:** 600 or default.

- **If you want people to use `yourdomain.com` (no www):**
  - Add an **A** record:  
    - **Type:** `A`  
    - **Name:** `@`  
    - **Value:** `75.2.60.5` (Netlify’s load balancer IP — confirm in Netlify’s “Set up custom domain” instructions in case it changes).  
  - Optionally add **CNAME** for `www` as above so both work.

4. **Remove or avoid conflicts:** If GoDaddy has an existing **A** record for `@` pointing somewhere else, delete it or change it to the Netlify IP above. Only one A record for `@` should point to Netlify.

5. Save in GoDaddy. DNS can take from a few minutes up to 24–48 hours to update.

### Step 4: SSL (HTTPS) on Netlify

- In **Domain settings**, Netlify will issue a free SSL certificate (HTTPS) once DNS is correctly pointing to Netlify.  
- If it says “Certificate pending”, wait for DNS to propagate and Netlify will retry automatically.

---

## Option B: GitHub Pages

Free hosting if you’re okay using Git and GitHub.

### Step 1: Put your site in a GitHub repo

1. Create a GitHub account at [github.com](https://github.com) if you don’t have one.
2. Create a **new repository** (e.g. `reviveflow-landing`). Don’t add a README if you’re uploading existing files.
3. On your computer, in Terminal (or Command Prompt), go to your project folder:
   ```bash
   cd /Users/test/Documents/projectx/landingPage
   ```
4. Initialize Git and push (replace `YOUR_USERNAME` and `reviveflow-landing` with your GitHub username and repo name):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - ReviveFlow AI landing page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/reviveflow-landing.git
   git push -u origin main
   ```

### Step 2: Turn on GitHub Pages

1. In the repo on GitHub: **Settings** → **Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**. Save.
4. Your site will be at `https://YOUR_USERNAME.github.io/reviveflow-landing/` (or `https://YOUR_USERNAME.github.io/reviveflow-landing`).

### Step 3: Use your GoDaddy domain with GitHub Pages

1. In the repo: **Settings** → **Pages** → **Custom domain**. Enter your domain (e.g. `www.yourdomain.com` or `yourdomain.com`). Save.
2. In **GoDaddy** → **My Products** → your domain → **DNS**:
   - For **www**:  
     - **CNAME** — Name: `www`, Value: `YOUR_USERNAME.github.io`.
   - For **root domain** (`yourdomain.com`):  
     - Use the **A** records GitHub shows in the Pages docs (e.g. `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` — add 4 A records for `@` with these values).  
     - See: [GitHub Pages custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

---

## Quick comparison

| | Netlify | GitHub Pages |
|--|--------|--------------|
| **Ease** | Easiest (drag-and-drop) | Need Git/GitHub |
| **Custom domain** | Yes, simple | Yes |
| **Free SSL** | Yes | Yes (on custom domain) |
| **Best for** | Quick deploy, no Git | Already using GitHub |

---

## After DNS is set

- Test both `http://yourdomain.com` and `https://yourdomain.com` (and `www` if you set it up).
- If something doesn’t load, wait up to 24–48 hours for DNS, then double-check the record types and values in GoDaddy against the host’s (Netlify or GitHub) instructions.

If you tell me your exact domain (e.g. `reviveflow.ai`) and whether you prefer Netlify or GitHub Pages, I can give you the **exact** DNS records to add in GoDaddy step-by-step.
