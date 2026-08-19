# Recruiter-Focused Personal Portfolio — Tamilselvan A

A modern, professional, recruiter-focused personal portfolio website built for **Tamilselvan A**, a 3rd-year Computer Science and Engineering student at SRM Institute of Science and Technology, Ramapuram, Chennai.

---

## ⚡ Candidate Positioning
- **Candidate Name:** Tamilselvan A
- **Role:** Computer Science & Engineering Student | Python Developer | AI/ML Enthusiast | Full-Stack Developer
- **Academic Standing:** 8.01 CGPA (3rd Year B.Tech CSE)
- **Primary Stack:** Python, Flask, Scikit-learn, TensorFlow/Keras, OpenCV, NLP, React, HTML5, CSS3, MySQL, Git/GitHub
- **GitHub:** [https://github.com/tamil200613](https://github.com/tamil200613)
- **LinkedIn:** [https://www.linkedin.com/in/tamilselvan-a-636935331](https://www.linkedin.com/in/tamilselvan-a-636935331)

---

## 🚀 Tech Stack
- **Frontend:** React 18, Vite 5, JavaScript (ES6+), HTML5, Vanilla CSS3 (Custom Glassmorphism Design System), Framer Motion
- **Backend (Python):** Python 3, Flask, Flask-CORS REST API (`server/app.py`)
- **Styling:** Custom dark developer theme, responsive flexbox/grid layout, smooth glassmorphism, cyan/sky accents (`#06b6d4`, `#38bdf8`), accessibility focus outlines
- **Resume:** PDF Resume integration (`public/resume/Tamilselvan_A_Resume.pdf`)

---

## 📁 Project Architecture
```
portfolio/
├── dist/                     # Production build output
├── public/
│   └── resume/
│       └── Tamilselvan_A_Resume.pdf   # Downloadable candidate PDF resume
├── server/
│   ├── app.py                # Python Flask REST API server (/api/contact, /api/projects, /api/health)
│   └── requirements.txt      # Python dependencies (Flask, flask-cors)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Sticky nav, mobile drawer, resume CTA
│   │   ├── Hero.jsx              # Recruiter first screen, interactive terminal graphic
│   │   ├── RecruiterSnapshot.jsx # 4 quick metric cards (8.01 CGPA, 4+ Projects, Python, AI/ML)
│   │   ├── About.jsx             # Candidate introduction & "What I Focus On" grid
│   │   ├── Skills.jsx            # Categorized skills badges (no fake percentages)
│   │   ├── Projects.jsx          # Featured Project 1 card + grid for Projects 2,3,4
│   │   ├── ProjectModal.jsx      # Problem-solution modal breakdown
│   │   ├── Experience.jsx        # Achievement-oriented practical timeline
│   │   ├── Education.jsx         # B.Tech CSE details & CGPA card
│   │   ├── Certifications.jsx   # Dynamic verified certification cards
│   │   ├── Achievements.jsx     # Honors & tech showcase cards
│   │   ├── GitHub.jsx            # Explore My GitHub Projects section
│   │   ├── LinkedInSection.jsx   # LinkedIn spotlight banner
│   │   ├── Contact.jsx           # Form validation connected to Flask backend
│   │   ├── ResumeCTA.jsx         # Bottom prominent resume CTA
│   │   ├── ResumeModal.jsx       # Inline resume PDF preview modal
│   │   ├── SocialIcons.jsx       # SVG social icons
│   │   └── Footer.jsx            # Recruiter footer with quick links & copyright
│   ├── data/
│   │   ├── skills.js             # Categorized skill datasets
│   │   ├── projects.js           # Exact 4 candidate projects data
│   │   ├── experience.js         # Practical experience highlights
│   │   ├── education.js          # Academic history & CGPA
│   │   ├── certifications.js     # Technical certifications
│   │   └── achievements.js       # Honors & presentation awards
│   ├── App.jsx                   # Main layout container & modal state
│   ├── main.jsx                  # React DOM root entry
│   └── index.css                 # Premium dark CSS design system tokens
├── index.html                    # SEO meta tags, Open Graph, fonts
├── package.json
└── vite.config.js
```

---

## 📌 Featured Projects Included

1. **AI Resume Analysis & Job Recommendation System** *(Featured Project)*
   - **Description:** AI-powered recruitment support platform analyzing resumes using NLP, evaluating ATS compatibility, identifying skills/skill gaps, and recommending matching jobs.
   - **Tech:** Python, Flask, Scikit-learn, NLP, HTML, CSS, JavaScript
   - **GitHub:** `https://github.com/tamil200613/AI-RESUME-ANALYSIS-AND-JOB-RECOMMENDATION.git`

2. **AI-Powered Learning Platform**
   - **Description:** Intelligent learning platform delivering personalized learning support and adaptive content recommendations using machine learning.
   - **Tech:** Python, Flask, Scikit-learn, HTML, CSS, JavaScript
   - **GitHub:** `https://github.com/tamil200613/AI-POWERED-LEARNING.git`

3. **Real-Time Emotion Detection System**
   - **Description:** Computer vision application detecting facial expressions from camera feeds and classifying emotions using CNNs.
   - **Tech:** Python, TensorFlow, Keras, OpenCV, Haar Cascade, CNN
   - **GitHub:** `https://github.com/tamil200613/Emotion_model`

4. **Employee Management System**
   - **Description:** Web-based employee management application with secure authentication and complete CRUD operations.
   - **Tech:** Python, Flask, MySQL, HTML, CSS, Bootstrap
   - **GitHub:** Fallback profile link `https://github.com/tamil200613`

---

## 🛠️ How to Run Locally

### 1. Run React Frontend (Vite)
```bash
# Install NPM dependencies
npm install

# Start development server
npm run dev
```

### 2. Run Python Flask Backend
```bash
# Navigate to server directory
cd server

# Install Python requirements
pip install -r requirements.txt

# Start Flask server
python app.py
```
The Flask API runs at `http://127.0.0.1:5000/api/health`.

### 3. Build Production Bundle
```bash
npm run build
```

---

© 2026 Tamilselvan A. All rights reserved.
