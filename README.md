# RaoAbdullah.github.io

[![Live Site](https://img.shields.io/badge/Portfolio-Live_Website-success?style=for-the-badge&logo=googlechrome)](https://raoabullah.github.io/RaoAbdullah.github.io/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/)
[![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-222222?style=for-the-badge&logo=github)](https://pages.github.com/)

**RaoAbdullah.github.io** is the personal engineering portfolio of **Rao Abdullah Nasir**, B.E. Computer Systems Engineering graduate (Dec 2026) from Mehran University of Engineering & Technology (MUET), Jamshoro. Deployed natively via GitHub Pages using 100% static, responsive HTML5, CSS3, and ES6+ JavaScript.

---

## 📌 Portfolio Sections & Verified Content

* **Hero & Executive Summary:** Formal portrait (`assets/profile.jpg`), animated KPI counters (**5 Internships**, **17 Certifications**, **Top 300 of 16,000+**, **654 Automated Tests**), rotating role banner, and marquee tech strip.
* **National Honors & Academic Distinctions:**
  * **Alibaba Cloud AI Hackathon Pakistan 2026:** National Finalist (**Top 300 / 16,000+ teams**; NASTP Karachi & Pak-China Friendship Centre, Islamabad; ID `KHI-03OCT26-P00824-4`).
  * **MUET CSE Final Year Project (STAFDRS):** **2nd Position in Entire Batch & Department** (Dec 2026).
  * **Google AI Seekho 2026 Hackathon:** **11th Position Nationwide** & Regional Shortlist.
  * **DecentraSec × ScholarMark × ACM Symposium:** Scholarly Presentation on **GuardPulse** (UN SDG 13).
* **Experience Timeline (5 Internships):** Reverse-chronological industry timeline (`SoloGenAI Pvt. Ltd.`, `Decode Lab.tech`, `Qwetrum Technologies`, `Technologia Solutions LLC`, `MUET Electronic Engineering`).
* **Featured Flagship Systems (`index.html`) & 23-Project Archive (`projects.html`):** Full showcase of **STAFDRS**, **Tadbeer AI 2.0**, **RaftFS**, **Decentralized Academic Credential Verification System (Blockchain CS491 CEP)**, **PrepMaster**, **GuardPulse**, **Heart Disease Predictor**, web services, networking/DSP, and hardware builds with interactive category filters.
* **Interactive 3D & Synthesized Web Audio FX:** Real-time 3D spatial neural constellation `<canvas>`, cursor-tracked 3D card tilt + specular glare, and lightweight browser Web Audio synthesizer (`🔊 SFX` / `🔇 Muted` toggle).
* **Academic Record & GPA Trajectory:** MUET B.E. Computer Systems Engineering (`3.21 / 4.00` CGPA, `117 credits`, `0 failures`, `Sem 6: 3.47`, `Sem 7: 3.44`) with pure CSS 7-semester bar chart.
* **Filterable 17-Certification Vault:** Category filters covering AI & Cloud, Hackathons & Research, Internships, and Core Engineering (including **Google AI Essentials Specialization** and Coursera verification links).

---

## 🏗️ Architecture & Sections

```mermaid
flowchart TD
    subgraph Landing ["index.html - Main Hub"]
        HERO["Hero + Portrait + KPIs"]
        HONORS["01. National Honors & Distinctions"]
        EXP["02. 5-Internship Timeline"]
        FEAT["03. Featured Flagship Systems"]
        SKILLS["04. Technical Skills Matrix"]
        EDU["05. Education & 7-Sem GPA Chart"]
        CERTS["06. Filterable 17 Certifications"]
        CONTACT["07. Contact & Copy Email"]
        HERO --> HONORS --> EXP --> FEAT --> SKILLS --> EDU --> CERTS --> CONTACT
    end

    subgraph Catalog ["projects.html - Full Library"]
        FILTERS["Domain Filters: AI / Systems & Blockchain / Web / Hardware"]
        ALL_PROJECTS["23 Categorized Projects"]
        FILTERS --> ALL_PROJECTS
    end

    FEAT --> Catalog
```

---

## 📂 Repository File Structure

```text
RaoAbdullah.github.io/
├── .nojekyll                  # Ensures clean static serving on GitHub Pages
├── index.html                 # Main landing page
├── projects.html              # Interactive filterable library of 22 projects
├── script.js                  # Theme toggle, role rotator, counters, filters & copy email
├── style.css                  # Editorial brutalist-minimal design tokens & responsive grids
├── assets/
│   └── profile.jpg            # Portrait photography
└── README.md                  # Portfolio documentation
```

---

## 🚀 Local Development

```bash
git clone https://github.com/RaoAbullah/RaoAbdullah.github.io.git
cd RaoAbdullah.github.io
python -m http.server 8000
```
Open `http://localhost:8000` in your browser.

---

## 👤 Contact & Links
* **Rao Abdullah Nasir**
* **Email:** [abdullahnasirrao7@gmail.com](mailto:abdullahnasirrao7@gmail.com)
* **LinkedIn:** [linkedin.com/in/rao-abdullah-rajput](https://www.linkedin.com/in/rao-abdullah-rajput)
* **GitHub:** [github.com/RaoAbullah](https://github.com/RaoAbullah)
* **Live Portfolio:** [raoabullah.github.io/RaoAbdullah.github.io](https://raoabullah.github.io/RaoAbdullah.github.io/)
