# Sharmila L — Cloud & DevOps Engineer Portfolio

Interactive Three.js circular gallery portfolio built with clean HTML, CSS, and vanilla ES modules.

## Folder Structure

```text
Sharmila-Portfolio/
├── index.html                        # Entry document & section panels
├── .nojekyll                         # Static GitHub Pages bypass
├── css/
│   └── style.css                     # Editorial styles & print stylesheet
├── js/
│   ├── data.js                       # Profile, projects, pipelines, certifications
│   └── app.js                        # Three.js gallery, search, filters & viewer
├── assets/
│   ├── images/
│   │   ├── profile.jpg               # Profile portrait
│   │   ├── covers/                   # 6 project exhibition cover artworks
│   │   ├── certificates/             # 3 certification scans
│   │   └── projects/                 # 43 screenshots across 6 projects
│   └── resume/
│       └── Sharmila_L_Resume_DevOps.pdf  # Current DevOps resume (PDF)
└── archive/
    ├── sharmila_portfolio (3).html   # Original single-file backup
    ├── Sharmila_Resume_old.docx      # Previous DOCX resume
    └── Sharmila_Resume_old.pdf       # Previous PDF resume
```

## Run Locally

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Then open `http://localhost:8080/`.

## Customize Links & Direct Form Delivery

Edit `PROFILE` and `PROJECTS` inside `js/data.js`:

- Add your GitHub profile URL to `PROFILE.github` to display it in Contact.
- Add per-project `repo` or `live` URLs to show **View Source** and **Live Demo** buttons inside project details.
- Set `PROFILE.formEndpoint` to a Web3Forms access key or Formspree endpoint URL to enable direct in-browser message delivery without opening an email client.

## Deploy to GitHub Pages

1. Push this repository to GitHub (excluding `archive/` if you prefer a smaller repository).
2. Open **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, then save.
