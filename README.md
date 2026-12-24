# Monika K — Aspiring Data Analyst

A responsive personal portfolio built with semantic HTML, CSS, and vanilla JavaScript. It is a static site and does not require Node.js, npm, or a build step.

## Project structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── profile-placeholder.svg
    ├── profile.jpg                 # add your own photo (optional)
    └── Monika_K_Resume.pdf         # add your own resume PDF
```

## Personalize before publishing

1. Replace `assets/profile-placeholder.svg` in the hero image tag in `index.html` with your own image path, such as `assets/profile.jpg`. Add the image to `assets/` and update its alt text to describe your photo.
2. Add your resume PDF at `assets/Monika_K_Resume.pdf`. The resume buttons already use this relative path.
3. Replace the project placeholder descriptions and disabled repository buttons only when you have real project work and repository URLs to share.
4. The contact form performs client-side validation only. It does not send or store submissions. To accept messages, connect it to a backend or an external form service; alternatively, use the displayed email link.

## Run locally

Open `index.html` directly in a modern browser, or serve this folder with any static file server. No compilation or dependency installation is needed.

## Publish with GitHub Pages

1. Create a new repository on GitHub (for example, `monika-portfolio`). Choose public if you want recruiters to access it without signing in.
2. From a terminal in the project folder, initialize Git and push the files:

   ```bash
   git init
   git add index.html css/style.css js/script.js assets/profile-placeholder.svg README.md
   git commit -m "Create Monika K portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/monika-portfolio.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME` and the repository name with your own. Add your own profile photo and resume PDF to the repository as well.
3. On GitHub, open the repository and go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**. Select the `main` branch and the `/(root)` folder, then click **Save**.
5. After GitHub Pages finishes deploying, the published link appears in the Pages settings. It will usually be `https://YOUR-USERNAME.github.io/monika-portfolio/`.

The site uses relative asset paths and can also be hosted from a repository subpath. Google Fonts and Font Awesome load from their public CDNs; the page remains structured and usable if those decorative resources are unavailable.
