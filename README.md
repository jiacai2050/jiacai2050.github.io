Personal homepage of **Jiacai Liu (刘家财)** — systems programmer, Emacs hacker, open source builder, and host of EmacsTalk & RustTalk.

- **Primary**: https://jiacai2050.github.io/
- **Mirrors**:
  - GitLab Pages: https://jiacai2050.gitlab.io/
  - Codeberg Pages: https://jiacai2050.codeberg.page/

## Features

- **Zero-build static site**: Plain HTML, CSS, and vanilla JavaScript (`index.html`, `styles.css`, `main.js`) with no bundler or runtime dependencies.
- **Adaptive theme**: Follows system `prefers-color-scheme` automatically, with manual light/dark toggle persisted in `localStorage`.
- **Interactive sections**: Keyboard-accessible project category filter and one-click copy for the Clojure bio snippet.
- **Multi-host mirroring**: Automatically mirrored to Codeberg and GitLab on every push to `main`.

## Structure

```text
.
├── index.html                   # Page markup and content
├── styles.css                   # Layout, theme tokens, and responsive styles
├── main.js                      # Theme sync, project filter, and clipboard copy
├── .gitlab-ci.yml               # GitLab Pages deployment config
└── .github/workflows/mirror.yml # Auto-mirror workflow to Codeberg & GitLab
```

## Local Preview

Any static HTTP server works:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.
