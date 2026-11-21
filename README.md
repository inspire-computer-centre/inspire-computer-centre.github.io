# Inspire Computer Training Centre – Official Website

Official website for **Inspire Computer Training Centre**, Bhalki, Karnataka, managed under the aegis of **Vaishnavi Educational Charitable Trust**.

Built with React 18, Vite, TypeScript, and Tailwind CSS.

---

## 📌 Institute Details

- **Institute Name:** Inspire Computer Training Centre
- **Parent Organization:** Vaishnavi Educational Charitable Trust
- **Location:** Government Hospital Opposite, Bhalki, Karnataka – 585328, India
- **Contact Number:** +91 9845556207
- **WhatsApp Support:** +91 9845556207
- **Tagline:** *Learn Today, Lead Tomorrow.*
- **Current Status:** Admissions Open

---

## 🚀 Key Features

1. **Modern Responsive Design:**
   - Designed with institute brand colors: Navy Blue (`#071B49`) and Vibrant Orange (`#F47721`).
   - 100% mobile-first design responsive on smartphones, tablets, and wide monitors.

2. **13 Certified Courses:**
   - Basic Computer Fundamentals
   - English Typing
   - Kannada Nudi Typing
   - Hindi Typing
   - Tally ERP 9 with GST
   - Tally Prime
   - MS Office
   - MS Word 2019
   - MS Excel 2019
   - MS PowerPoint 2019
   - DTP Work
   - Commerce Coaching
   - Shorthand (Stenographer)

3. **Specialized DTP Work Showcase:**
   - Dedicated service section covering College Projects, Book Typesetting, Question Paper Typing, PageMaker, Adobe InDesign, Photoshop, and High-Speed Printing/Scanning.

4. **Interactive WhatsApp Admission Desk:**
   - Validates student name, 10-digit Indian mobile number, and chosen course.
   - Automatically formats and launches a pre-filled enquiry directly to the official admission number (+91 9845556207).

5. **Local Business & Educational SEO Built-in:**
   - Complete Schema.org JSON-LD structured data for `EducationalOrganization` and `LocalBusiness`.
   - Open Graph and Twitter card metadata for WhatsApp and social previews.
   - Optimized for target search queries:
     - *Inspire Computer Training Centre Bhalki*
     - *Computer Training Centre in Bhalki*
     - *Computer Classes in Bhalki*
     - *Computer Institute in Bhalki*
     - *MS Office Classes in Bhalki*
     - *Tally Classes in Bhalki*
     - *English Typing Classes in Bhalki*
     - *Kannada Nudi Typing Classes in Bhalki*
     - *Computer Courses in Bhalki*
   - Includes `robots.txt` and `sitemap.xml`.

6. **Interactive Facilities & Lab Gallery:**
   - Highlights 5 core strengths: Experienced Faculty, Practical Training, Modern Computer Lab, Certificate Provided, and Job-Oriented Courses.
   - Category-filtered lightbox gallery for computer laboratory, workstations, and training classrooms.

---

## 🛠️ Technology Stack

- **Frontend Library:** React 18
- **Build Tool:** Vite 6
- **Type Safety:** TypeScript
- **Styling:** Tailwind CSS & PostCSS
- **Icons:** Lucide React
- **Structured Data:** JSON-LD Schema.org

---

## 💻 Local Setup & Development

### 1. Prerequisites
- Node.js (version 18+ or later)
- npm (version 9+ or later)

### 2. Installation
```bash
# Clone the repository
git clone <repository-url>
cd inspire-computer-centre

# Install project dependencies
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
The website will start at `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
```
The optimized production bundle will be generated in the `dist/` directory ready for deployment on Vercel, Netlify, Cloudflare Pages, or cPanel hosting.

---

## 🔍 Google Search Console & Local SEO Integration Guide

To maximize local discovery for students and parents searching for computer classes in Bhalki:

### Step 1: Google Search Console Verification
1. Open [Google Search Console](https://search.google.com/search-console).
2. Choose **URL Prefix** or **Domain** and enter the final live website domain (e.g. `https://inspirecomputercentre.com`).
3. Select verification method:
   - **HTML Tag Method (Recommended):** Copy the meta tag provided by Google (e.g. `<meta name="google-site-verification" content="..." />`) and paste it into the `<head>` of `index.html`.
   - **DNS TXT Record:** Add the verification TXT record to your domain's DNS manager.
4. Click **Verify**.

### Step 2: Submit Sitemap
1. Inside Google Search Console, navigate to the **Sitemaps** menu in the left sidebar.
2. Enter `sitemap.xml` in the "Add a new sitemap" input.
3. Click **Submit**. Google will process the sitemap to discover all website sections.

*(Note: Search engine indexing and ranking timelines depend on Google search algorithms and search demand; indexing is subject to standard crawl schedules).*

---

## 📍 Google Business Profile Setup & Linking Guide

Setting up a Google Business Profile ensures the institute appears on Google Maps and Google Local 3-Pack when someone searches for *"computer classes near me"* or *"computer institute in Bhalki"*:

1. Go to [Google Business Profile](https://www.google.com/business/).
2. Sign in with the official institute Google account.
3. Enter Institute Name: **Inspire Computer Training Centre**.
4. Primary Category: **Computer Training School** (Secondary categories: *Educational Consultant*, *Typing Service*).
5. Address:
   - Street Address: **Opposite Government Hospital**
   - City: **Bhalki**
   - State: **Karnataka**
   - PIN Code: **585328**
6. Phone Number: **+91 9845556207**.
7. Website Link: Enter the live website URL.
8. Operating Hours: Monday to Saturday (7:30 AM – 8:00 PM).
9. Verification: Complete the verification process (typically via SMS or video verification as required by Google).
10. Photos: Upload clear photos of the computer laboratory, entrance banner, workstations, and reception desk.

---

## 🖼️ Updating Lab & Classroom Photos

To replace placeholder gallery images with actual photographs of the institute:
1. Save your photos in the `public/images/` directory (e.g., `lab-1.jpg`, `typing-desk.jpg`).
2. Update the image paths in [src/data/galleryData.ts](file:///c:/Users/Amar/OneDrive/Desktop/demo/inspire-computer-centre/src/data/galleryData.ts).

---

## 📄 License & Organization

Managed by **Vaishnavi Educational Charitable Trust**, Bhalki, Karnataka.  
All intellectual property and trademarks belong to Inspire Computer Training Centre.
