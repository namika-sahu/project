# Jarurat Care — Patient Records Dashboard

This repository contains a React + Vite implementation of a simple Patient Records Dashboard.

## App Location
- Source code lives in `patient-dashboard/`

## Quick Start

```bash
cd patient-dashboard
npm install
npm run dev
# Open http://localhost:5173
```

## Build & Preview

```bash
cd patient-dashboard
npm run build
npm run preview
```

## Features Overview
- Navigation: Home, Patients, About
- Patients page: fetches mock data from JSONPlaceholder, search by name, view details in modal, add new patient (local state)
- Loading and error states
- Responsive styling

## Deploy
- Vercel / Netlify: Build with `npm run build`, publish the `dist` folder.
