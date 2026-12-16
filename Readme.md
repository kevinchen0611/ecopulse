# 🌱 EcoPulse: Campus Carbon Footprint & Sustainability Tracker

**EcoPulse** is a lightweight, zero-backend web application built to help university students track daily low-carbon habits, visualize their environmental impact, and build sustainable campus routines aligned with **UN Sustainable Development Goals (SDGs)**.

* **Team Members:** Kevin (`1143501`), York (`1143513`) — *IBPI Apartment*
* **Aligned UN SDGs:** **SDG 12** (*Responsible Consumption and Production*) & **SDG 13** (*Climate Action*)

---

## 🛠️ 1. Software Tools & Tech Stack

To ensure fast loading speeds, clean responsive layouts, and zero-latency interactivity without relying on heavy external frameworks or backend servers, we utilized the following tools and technologies throughout development:

* **Code Editor & Development Environment:**
  * **Visual Studio Code (VS Code)** with the **Live Server** extension for real-time browser preview and debugging.
* **Frontend Core Technologies:**
  * **HTML5:** Semantic webpage structuring across our 4 core pages (`index.html`, `calculator.html`, `missions.html`, and `dashboard.html`).
  * **CSS3 (`style.css`):** Custom styling implementing CSS Variables for our eco-green color palette, CSS Grid, and Flexbox for Responsive Web Design (RWD) across desktop and mobile devices.
  * **Vanilla JavaScript (`script.js`, ES6+):** DOM manipulation, animated impact counters, real-time carbon footprint calculations, dynamic progress bar updates, and `localStorage` data persistence.
* **Data Visualization & UI Assets:**
  * **Chart.js:** Integrated into the Analytics Dashboard to render interactive 7-day carbon reduction trend lines and category breakdown charts.
  * **Google Fonts & Font Awesome:** Clean typography (*Plus Jakarta Sans* / system sans-serif) and vector UI icons.
* **Design, Collaboration & Deployment:**
  * **Git & GitHub / GitHub Pages:** Version control, code collaboration between teammates, and hosting the live website.
  * **Google Slides & Screen Recording Tools:** Drafting wireframe mockups, preparing presentation slides, and recording the 3-minute demonstration video.

---

## ⏱️ 2. Where We Spent the Most Time Working

We dedicated the largest portion of our development time to three key areas:

1. **Interactive Logic & Data Persistence (`script.js`):**
   Designing the Carbon Footprint Calculator to dynamically calculate total $\text{CO}_2$ savings, convert abstract emission numbers into tangible *"equivalent trees planted"*, update the daily goal progress bar smoothly, and synchronize daily records with the Mission Wall and Dashboard via `localStorage` required extensive testing and edge-case debugging.
2. **Responsive Layout & Visual Consistency (`style.css`):**
   Ensuring that multi-column card grids, interactive checklists, and charts remained well-aligned and readable on both widescreen laptops and narrow mobile screens took careful refinement of CSS Grid breakpoints and spacing.
3. **Incorporating Peer Feedback (Post-Progress Demo Updates):**
   Reviewing suggestions from classmates and the instructor after the midterm progress demo, and integrating meaningful UI/UX improvements—such as enhanced visual feedback, clearer SDG indicators, and interactive features—into the final build.

---

## ✨ 3. Which Parts We Created by Ourselves

* **Original Concept, Copywriting & Carbon Metrics:** Independently conceptualized the EcoPulse campus sustainability theme, wrote all website content, and designed the daily campus habit checklists and tree-planting conversion formulas tailored to university students.
* **Complete HTML Structure & Custom CSS Styling:** All four HTML pages (`index.html`, `calculator.html`, `missions.html`, `dashboard.html`) and the entire `style.css` stylesheet (including color variables, card components, progress bars, and responsive layouts) were written from scratch by our team without using pre-built CSS templates (such as Bootstrap or Tailwind templates).
* **Custom Vanilla JavaScript Logic:** All event listeners, animated number counters, carbon reduction calculations, reset controls, and `localStorage` state management functions were coded by ourselves.
* **External Libraries Used:** Standard external resources were utilized strictly for typography (*Google Fonts*), icons (*Font Awesome*), and chart rendering (*Chart.js*), while all datasets and styling were configured by our team.

---

## 👥 4. Team Division of Work

| Team Member | Student ID | Primary Responsibilities |
| :--- | :--- | :--- |
| **Kevin** | `1143501` | **UI/UX Design, Content Architecture & Frontend Styling**<br>• Designed the overall visual identity, color scheme, and wireframe drafts.<br>• Built the semantic HTML structure and responsive CSS layouts (`style.css`) for the Home Page (`index.html`) and Mission Wall (`missions.html`).<br>• Researched SDG 12 & 13 alignment and authored the campus sustainability copywriting and quiz content.<br>• Co-produced the presentation slides and final project documentation. |
| **York** | `1143513` | **JavaScript Interactivity, Data Logic & Dashboard Integration**<br>• Developed the core Vanilla JavaScript engine (`script.js`), including the animated impact counters and real-time Carbon Calculator logic (`calculator.html`).<br>• Implemented `localStorage` data saving to link user actions across pages.<br>• Built the Analytics Dashboard (`dashboard.html`) and integrated Chart.js visualizations.<br>• Handled GitHub hosting/deployment and edited the 3-minute website introduction video. |

---

## 🚀 Getting Started Locally

1. Clone or download this repository.
2. Ensure all core files (`index.html`, `calculator.html`, `missions.html`, `dashboard.html`, `script.js`, `style.css`, and `README.md`) remain in the same root folder.
3. Open `index.html` in any modern web browser (or launch with **VS Code Live Server**).