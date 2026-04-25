# Bouabdallah Ouchene - Professional Civil Engineer Portfolio

A modern, responsive, and highly dynamic portfolio website built for a Civil Engineer. Designed with a focus on aesthetics, smooth animations, and a clean user experience to showcase professional experience, education, skills, and projects.

## 🚀 Features

- **Hero Section**: Features an animated, floating profile photo with a spinning background ring. Includes direct call-to-action buttons for getting in touch, viewing experience, and downloading the CV.
- **Dark Mode / Light Mode**: A seamless, fully integrated dark mode toggle in the navigation bar that gracefully shifts the entire color palette of the application.
- **Centralized Data Management**: All portfolio data (experience, education, skills, contact info) is isolated in a single `src/data/portfolio.js` file. Updating the portfolio requires absolutely zero changes to the UI components.
- **Experience Timeline**: A chronological layout detailing professional roles, companies, dates, and responsibilities.
- **Education Background**: Highlights academic achievements, degrees, and thesis information in structured cards.
- **Skills Showcase**: Categorized skills (Engineering Software & Office Tools) displayed in a centered, responsive flex layout with relevant `lucide-react` icons.
- **Languages**: Clean visual representation of language proficiency.
- **Custom Animations**: Pure CSS custom animations including `fade-in-up` for smooth scroll reveals, `hero-float` for hovering elements, and `spin-slow` for decorative backgrounds.
- **Responsive Design**: Carefully crafted to look perfect on mobile phones, tablets, and large desktop screens.

## 🛠️ Technology Stack

- **Framework**: [React](https://react.dev/) via [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: Inter (Google Fonts)

## 📁 Project Structure

```text
src/
├── assets/          # Static assets like images (e.g., profileImage.png)
├── components/      # Reusable React UI components
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── EducationCard.jsx
│   ├── Experience.jsx
│   ├── ExperienceCard.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Languages.jsx
│   ├── Skills.jsx
│   └── ui/          # Generic UI elements (cards, etc.)
├── data/
│   └── portfolio.js # The single source of truth for all text/data in the app
├── App.jsx          # Main application layout and dark mode state
├── index.css        # Tailwind directives and custom @keyframes animations
└── main.jsx         # React entry point
```

## ⚙️ How to Run Locally

1. **Clone or Download** the repository.
2. **Install Dependencies**:
   Open your terminal in the project directory and run:
   ```bash
   npm install
   ```
3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
4. **View the App**: Open your browser and navigate to `http://localhost:5173`.

## 📝 How to Update Your Information

To update any text on the website (adding a new job, updating your bio, or changing a skill), you do not need to touch the complex React components. 

Simply open the file `src/data/portfolio.js` and edit the structured data. The entire website will automatically re-render with your new information!
