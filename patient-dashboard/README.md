# Patient Records Dashboard (Jarurat Care)

A simple React + Vite application showcasing a Patient Records Dashboard with routing, API integration, search, details modal, and responsive UI.

## Features
- Home, Patients, About pages with navigation
- Patients page:
  - Fetches mock patient data from `https://jsonplaceholder.typicode.com/users`
  - Displays responsive card grid (Name, Age, Contact)
  - Search by name
  - View details in a modal
  - Add New Patient (local state only)
- Loading and error states
- Responsive styling (desktop and mobile)

## Tech Stack
- React + TypeScript
- Vite
- React Router
- CSS (no UI framework required)

## Getting Started

```bash
# 1) Install dependencies
npm install

# 2) Start the dev server
npm run dev
# The app runs at http://localhost:5173

# 3) Build for production
npm run build

# 4) Preview production build
npm run preview
```

## Project Structure

```
src/
  components/
    AddPatientForm.tsx
    Modal.tsx
    PatientCard.tsx
    SearchBar.tsx
  pages/
    About.tsx
    Home.tsx
    Patients.tsx
  App.tsx
  main.tsx
  index.css
```

## Screenshots

Add screenshots here:
- Home page
- Patients page (list + modal)
- Mobile layout

## Deployment

Deploy to Vercel or Netlify:
- Build command: `npm run build`
- Output directory: `dist`
- For single-page app routing, enable "fallback to `index.html`" (Vercel/Netlify handle this automatically).
