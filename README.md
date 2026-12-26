# TGD – The Good Doctors
### Official Digital Platform & Medical Student Academic Ecosystem

![TGD Logo](assets/images/tgd-logo.png)

An official, premium, multi-page web application engineered for **TGD – The Good Doctors**. This platform serves as the digital headquarters, structured academic hub, clinical skills simulator, and public health command center for our medical student initiative.

---

## 🌟 Architecture & Features

### 1. True Multi-Page Structure
Every section of the platform is an independent, dedicated page with its own URL, layout, breadcrumb hierarchy, and interactive functionality:
- **[Home (index.html)](index.html)**: Hero section, mission/vision statements, 4 core pillars, featured high-yield resources, latest news, upcoming simulation workshops, executive team spotlight, and community CTA.
- **[About Us (about.html)](about.html)**: The founding story, visual 2024–2027 timeline, 6 foundational medical values, organizational committee framework, and institutional partners (Faculty of Medicine, Jordan University Hospital, Ministry of Health).
- **[News & Activities (news.html)](news.html)**: Full news center with real-time text search, category filters (Health Campaigns, Suture Workshops, Symposia, Volunteering Caravans), featured highlight banner, and activity grid.
- **[Dedicated Activity Story (news-detail.html)](news-detail.html)**: Individual activity story view with metadata, impact metrics, photo gallery, and related activities slider.
- **[Academic Hub (academic.html)](academic.html)**: Structured academic library for medical students across Years 2 to 6, curriculum progression cards, search & filter engine, student contribution invitation, and an **Interactive OSCE Station Simulator with timed 8-minute countdown and standardized clinical rubrics!**
- **[Academic Year Portal (academic-year.html)](academic-year.html)**: Year-specific portals (2nd, 3rd, 4th, 5th, 6th Year) with subject tabs (Anatomy, Pathology, Pharmacology, Internal Medicine, Surgery, Pediatrics, Ob/Gyn, etc.) and material type filters.
- **[Dedicated Resource Guide (academic-resource.html)](academic-resource.html)**: Deep dive into any study guide or OSCE checklist with high-yield clinical pearls, learning objectives, file specifications, in-browser document previewer, rating, download trigger, and "Save to Study Stash" bookmarks.
- **[Membership – Join TGD (join.html)](join.html)**: Benefits of membership, team departments, expectations, interactive FAQs, and a **3-step membership application form with real draft saving, validation, and official reference ID generation (e.g. `APP-2026-XXXX`)!**
- **[Our Team (team.html)](team.html)**: Directory of executive board members and committee directors with clinical specialty interests, biographies, academic year, and LinkedIn/email links.
- **[Events & Calendar (events.html)](events.html)**: Upcoming and past simulation masterclasses, calendar breakdown, seat capacity meters, and categories.
- **[Event Details & Pass Booking (event-detail.html)](event-detail.html)**: Detailed session agenda schedule, speaker profile, venue directions, and **interactive seat booking modal that generates an official attendee pass code!**
- **[Contact Us (contact.html)](contact.html)**: Multi-department inquiry routing, physical campus directions (Faculty of Medicine, University Medical Campus), and social channels.
- **[Admin & Content Management Portal (admin.html)](admin.html)**: Passcode-protected administrative dashboard (`tgd2026` or one-click demo login). Provides live management of membership applications (review, status change to "Under Review", "Shortlisted", "Accepted"), academic resources CRUD, news publisher, event scheduler, and complete system JSON backup & export!

---

## 🎨 Visual Identity & Brand Direction

- **Primary Brand Color**: `#0B1B3D` (TGD Deep Navy Blue — matched directly from the official logo)
- **Secondary Color**: `#16284F` (TGD Indigo)
- **Accent Wing Blue**: `#4B6B94` (Derived directly from the elegant curve inside the logo's 'G')
- **Clinical Accent**: `#0D9488` / `#14B8A6` (Clinical precision teal)
- **Typography**: Clean, geometric medical typography via Google Fonts (`Plus Jakarta Sans` & `Outfit`)
- **Official Logo**: Preserved with original proportions at `assets/images/tgd-logo.png`.

---

## 🚀 How to Run the Website

The website has zero server-side build lock-in. You can run it immediately in multiple ways:

### Option A: Open Directly in Any Web Browser
Simply double-click or open any HTML file (e.g., `index.html`) in Google Chrome, Microsoft Edge, Safari, or Firefox:
```
file:///C:/Users/Ahmad%20dwiri/.gemini/antigravity/scratch/tgd-the-good-doctors/index.html
```

### Option B: VS Code Live Server / Local Web Server
1. Open folder `C:\Users\Ahmad dwiri\.gemini\antigravity\scratch\tgd-the-good-doctors` in VS Code or your preferred editor.
2. Click **"Go Live"** on `index.html` or run your preferred local server:
   ```bash
   npx serve .
   # or
   python -m http.server 8000
   ```

---

## 🔐 Administrative Access
To access the Admin & Content Management Portal:
- Navigate to `admin.html` (or click "Admin Portal" in the top banner).
- Enter the default administrative passcode: **`tgd2026`** (or click **"Quick One-Click Demo Access"**).
- You can review live applications submitted via `join.html`, publish new resources, manage activities, and export the entire platform database.
