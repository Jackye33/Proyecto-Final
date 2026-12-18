# RAW ZINE — Independent Visual Culture & Research

**RAW ZINE** is an editorial web project built entirely with **semantic HTML5**, **modern CSS3 (BEM methodology)**, and **modular JavaScript**, deployed to production via **Netlify** (`https://rawzine.netlify.app/`).

The site showcases the visual, editorial, and research identity of an independent publication focused on *underground* culture, *free parties*, self-production, and the reclamation of cultural spaces.

---

## 🎯 Vision and Design Process (Figma & Dev Mode)

The development originates from a *wireframe* and high-fidelity prototype previously designed in **Figma**. Through **Figma Dev Mode**, the key elements of the design system were accurately extracted and integrated:

- **Vector iconography:** Clean extraction of SVG icons integrated directly into the HTML markup.
- **Color palette:** Exact definition of HEX values (`#000000`, `#d4ff00`, `#1a1a1a`, `#ffffff`) to guarantee high visual contrast and a coherent *cyber-underground* aesthetic.
- **Layout and spacing:** Faithful reproduction of proportions, grids, typography, margins, and *padding* adapted to a *responsive* (*mobile-first*) approach.

---

## 🏗️ Project Architecture

To facilitate continuous deployment on Netlify and maintain a clear, scalable structure, the entry point (`index.html`) and global stylesheets (`global.css`, `index.css`) are located in the project root, while the remaining views and assets are organized into folders:

```text
PROYECTO-FINAL/
├── index.html          # Main page (Homepage)
├── global.css          # Variables, resets, header, footer, and global components
├── index.css           # Specific styles for the landing page (heroes and gradients)
├── HTML/               # Secondary views (gallery.html, studio.html, aboutUs.html)
├── CSS/                # Page-specific styles (studio.css, aboutUs.css, artworks.css)
├── JS/                 # Interactivity modules (global.js / hamburger_menu.js, lightbox.js, hero_slider.js, europe_map.js)
├── IMAGES/             # Visual assets optimized in .webp format
└── ASSETS/             # Local fonts in .woff2 format
```

---

## 📄 Structure and Pages (HTML5)

1. **Homepage (`index.html`)**
  - Full-screen visual storytelling landing page, structured into **three consecutive Hero sections** blended through dark gradients (`#0b070c` → deep violet) to maintain tonal continuity without visual breaks:
    - **Hero 1 — *Dancing Beyond Control*:** Interactive slider with arrow controls and touch support (*swipe*), smooth opacity transition, and direct access to the gallery.
    - **Hero 2 — *Taking Back the Spaces*:** Section dedicated to reclaiming abandoned warehouses and self-managed spaces as an alternative to commercial culture.
    - **Hero 3 — *Against the Repression*:** Editorial block centered on youth resistance against police repression and restrictions on protests and free gatherings.
  - Includes the structured *footer*, informational *marquee*, and calls to action leading to the different sections of the site.

2. **About Us (`HTML/aboutUs.html`)**
  - Presents the editorial manifesto (*The Magazine*, *Roots*, *Ethics*), the core values bar (*Selected Network*, *Research*, *Auto Production*, *Against Discrimination*, *Cultural Purposes*), and the featured articles grid (`.studio-grid`).
  - **Interactive European Map (`#europe-network`):** SVG visualization dynamically generated with **D3.js** and **TopoJSON** displaying the main nodes of the magazine's cultural network (**Brussels**, **Madrid**, and **Bologna**) connected by vector lines, staggered animations, and neon styling (`#D4FF00`).

3. **Gallery / Artworks (`HTML/gallery.html` / `artworks.html`)**
  - Visual section headed by a full-screen Hero with a darkening gradient (`linear-gradient`) and an interactive gallery that opens images and articles in a modal.

4. **Studio (`HTML/studio.html`)**
  - Space dedicated to RAW ZINE's creative lab, editorial projects, and visual archive, featuring a high-contrast header and an animated neon effect (`@keyframes neon-fade`).

---

## 🎨 Design System and CSS3

To reduce HTTP requests and keep the code scalable, cross-cutting styles were unified into `global.css`:

- **Global variables (`:root`):** Centralization of colors (`--color-brand: #D4FF00`, `--color-black: #000000`, `--color-white: #FFFFFF`, `--color-surface: #ECE6F0`, `--color-card-bg: #2C2C2C`), font families (`--font-brand`, `--font-primary`), and spacing (`--gap-grid`).
- **Local fonts (`.woff2`):** Local loading via `@font-face` and `rel="preload"` for **Monomaniac One** (400) and **Inter** (400, 500, 700), eliminating third-party dependencies and improving performance.
- **Visual continuity through gradients:** Layering of `linear-gradient` with `rgba()` channels directly over `.webp` images in the three sections `.hero`, `.hero_2`, and `.hero_3`, blending the photography seamlessly with the brand's nocturnal tone.
- **Reusable components:**
  - **Responsive Header and Navigation (`.header`, `.nav-overlay`):** Inverted-contrast logo, horizontal desktop menu, and mobile overlay panel with blur (`backdrop-filter: blur(4px)`).
  - **Neon Hero Banner:** Fluid typography with `clamp()` and animated multi-layer glow.
  - **Infinite Marquee (`.marquee`):** Continuous horizontal ticker with duplicated elements hidden from screen readers (`aria-hidden="true"`).
  - **3D Cylindrical Carousel (`.carousel`):** Three-dimensional gallery (`transform-style: preserve-3d` and `rotateY`) with pause on `:hover`.
  - **Adaptive Footer (`.footer`):** Semantic grid that shifts from 2×2 on mobile to 4 columns on desktop (`min-width: 992px`).

---

## ⚡ Interactivity and JavaScript (PEC 5)

In the latest phase of the project, JavaScript was integrated to deliver a fluid, accessible, and scalable experience, replacing older CSS *hacks*:

| Interaction | JS File | Pages | Technical Implementation |
| :--- | :--- | :--- | :--- |
| **Accessible Hamburger Menu** | `JS/global.js` / `JS/hamburger_menu.js` | All | Replaces the CSS *Checkbox Hack* with a semantic `<button>` using `aria-expanded` attributes. Toggles `.open` and `.no-scroll`, closing on outside click or the `Escape` key. |
| **Lightbox Modal Viewer** | `JS/lightbox.js` | Gallery, About Us | Replaces the `:target` selector to prevent abrupt scroll jumps. Injects content into an overlay modal and allows closing via the `×` button, dark backdrop click, or the `ESC` key. |
| **Interactive Hero Slider** | `JS/hero_slider.js` | Homepage (`index.html`) | Dynamically manages an array of objects (image, title, and description). Responds to arrow buttons (`←` / `→`) and touch gestures (*touch swipe*) using cyclic modular arithmetic. |
| **Interactive European Map** | `JS/europe_map.js` | About Us (`aboutUs.html`) | Dynamically renders an SVG vector map of Europe using **D3.js** (`geoMercator`), **TopoJSON**, and `world-atlas` data loaded via CDN. Uses `IntersectionObserver` to initialize the map only on scroll (*lazy load*), optimizes DOM insertion via `DocumentFragment`, projects the geographic coordinates of **Brussels**, **Madrid**, and **Bologna**, draws connections between nodes, and triggers staggered animations (`--drop-delay`) by adding the `.is-visible` class. |

---

## 🚀 Technical Evolution and Optimization

- **Refactoring and performance:** Unification of base styles in `global.css`, preloading of critical fonts, image compression to `.webp`, and removal of residual margins.
- **Lazy Initialization of the map:** The European map in `aboutUs.html` avoids unnecessary rendering on initial load thanks to `IntersectionObserver`, ensuring better performance and smoother scrolling.
- **Accessibility and W3C validation:** Proper use of heading hierarchies (single `<h1>` per page, semantic `<h2>` elements), `.sr-only` class, `aria-label` attributes, and replacing erroneous links with `<button type="submit">`.
- **Mobile responsive (`< 991px`):** Adjustment of `flex-shrink` and `flex` properties in the `header` to prevent overlapping and menu compression on narrow screens.
- **Continuous deployment:** Direct integration of GitHub (`Jackye33/PROYECTO-FINAL`) with **Netlify**, ensuring relative paths compatible with Linux servers (*case-sensitive*).
