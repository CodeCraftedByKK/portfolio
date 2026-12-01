<div align="center">

# Kanhaiya Kumar Bhardwaj — Portfolio

**Aspiring Software Engineer | Full-Stack Development & AI/ML | Building, Learning & Growing**

A responsive, dark-themed personal portfolio built with plain HTML, CSS and JavaScript. No frameworks, no build step.

[![GitHub Pages](https://img.shields.io/badge/Live-GitHub%20Pages-181717?style=for-the-badge&logo=github)](https://codecraftedbykk.github.io/portfolio/)
[![Render](https://img.shields.io/badge/Live-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://portfolio-zs5o.onrender.com/)

</div>

---

## Live Demo

| Platform | Link |
|---|---|
| GitHub Pages | https://codecraftedbykk.github.io/portfolio/ |
| Render | https://portfolio-zs5o.onrender.com/ |

> The Render deployment may take a few seconds to load on the first visit if the service has been idle.

---

## Preview

<!-- Add a screenshot of your site here, e.g. save it as images/preview.png -->
![Portfolio preview]
<img width="1818" height="963" alt="image" src="https://github.com/user-attachments/assets/5505d335-2d2e-42b2-971c-ae77a70829ff" />
<img width="1502" height="786" alt="image" src="https://github.com/user-attachments/assets/5dbc2928-3dd3-4c8d-af6d-efcd39be9a79" />
<img width="1455" height="953" alt="image" src="https://github.com/user-attachments/assets/6c8e482b-d9f0-4a73-a25e-0fcac9e4efa7" />




---

## About the Project

This portfolio presents who I am, what I have built, and what I am learning. I am a B.Tech Computer Science & Engineering student at **GLA University, Mathura**. I enjoy working across the stack, from Java and C++ logic to responsive web interfaces and Arduino sensor simulations. I built the site from scratch to practise clean, maintainable front-end code.

---

## Features

- **Hero section** with a photo background, a clear headline and quick links to GitHub, LinkedIn, Facebook and Instagram
- **About section** describing my engineering approach and goals
- **Project showcase** with category filters (IoT & AI, Full-Stack Web, Java & Core CS)
- **Project details modal** showing highlights, tech stack and links for each project
- **Technical skills** grouped by languages, web development, IoT & simulation, and tools
- **Education timeline** from school to university
- **Academic highlights** with achievement cards, each with an expandable photo gallery and social links
- **Contact section** with a copy-email button and a contact form
- **Responsive design** for desktop, tablet and mobile, including a collapsible mobile menu
- **Smooth scrolling and entrance animations**, with reduced-motion support
- **Warm dark colour palette** (matte black, coffee white and ember red) defined as CSS variables for easy theming

---

## Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 (semantic elements) |
| Styling | CSS3 (custom properties, Grid, Flexbox, animations) |
| Behaviour | Vanilla JavaScript (ES6+, DOM API) |
| Fonts | Inter, Space Grotesk, JetBrains Mono (Google Fonts) |
| Hosting | GitHub Pages and Render |

---

## Project Structure

```
portfolio/
├── assets/          # Additional static assets
├── images/          # Profile photo and project / achievement images
├── index.html       # Page markup
├── style.css        # All styles and design tokens
├── script.js        # Project data, filtering, modal and interactions
└── README.md
```

---

## Getting Started

You only need a browser to run this project.

### Run locally

```bash
# 1. Clone the repository
git clone https://github.com/CodeCraftedByKK/portfolio.git

# 2. Move into the folder
cd portfolio

# 3. Open index.html in your browser
```

For a local server with live reload, you can use the VS Code **Live Server** extension, or run:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

---

## Customisation

| What to change | Where |
|---|---|
| Name, headline, bio text | `index.html` |
| Social links | The `hero-cta` block and footer in `index.html` |
| Email address | The `emailText` element in `index.html` |
| Projects and their details | The project data in `script.js` |
| Colours and fonts | CSS variables at the top of `style.css` |
| Hero photo | Replace `images/profile.png` (path set in the `.hero` rule in `style.css`) |
| Add an achievement | Copy a `highlight-card` block in `index.html` and edit the text, photos and links |

---

## Deployment

### GitHub Pages
1. Push the code to the `main` branch.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. Save. The site will be available at `https://codecraftedbykk.github.io/portfolio/`.

### Render
1. Create a new **Static Site** on [Render](https://render.com) and connect this repository.
2. Leave the build command empty and set the publish directory to `.`
3. Deploy. Render rebuilds automatically on every push to `main`.

---

## Roadmap

- [ ] Connect the contact form to an email service
- [ ] Add more projects with live demos and write-ups
- [ ] Add a downloadable résumé
- [ ] Improve accessibility and Lighthouse scores

---

## Contact

- **Email:** communicatewithkk@gmail.com
- **GitHub:** [CodeCraftedByKK](https://github.com/CodeCraftedByKK)
- **LinkedIn:** [kanhaiya-kumar-bhardwaj](https://www.linkedin.com/in/kanhaiya-kumar-bhardwaj/)
- **Instagram:** [@kanhaiya.kumar.bhardwaj](https://www.instagram.com/kanhaiya.kumar.bhardwaj/)
- **Facebook:** [kanhaiya.kumarbhardwaj](https://www.facebook.com/kanhaiya.kumarbhardwaj)

---

<div align="center">

If you like this project, consider giving it a star.

Crafted with clean code by **Kanhaiya Kumar Bhardwaj**

</div>
