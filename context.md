# Role
Act as a Senior Full Stack Architect and Developer.

# Project Goal
Refactor and modernize two existing academic SPAs (Single Page Applications) used for university courses:
1. https://se.fi.uncoma.edu.ar/ayodc1/
2. https://se.fi.uncoma.edu.ar/so/

Build a modern educational platform consisting of a **Vite + React Frontend** and a **Node.js + Express Backend**.
The system is designed to host multiple university courses (SPAs) dynamically based on the URL.

# Core Architecture: "The File-System Database"
We are avoiding complex databases (SQL/NoSQL). instead, we will use the **Backend's File System** as the source of truth.

## 1. The Backend (Express.js)
- **Goal:** Serve static files and provide a simple API to read/write JSON files and upload assets.
- **Folder Structure:**
  - `/public/data/` -> Stores the `{subjectId}.json` files (the "database").
  - `/public/files/` -> Stores the uploaded PDFs and images organized by subject.
- **Static Serving:** The backend must expose the `/public` folder so the frontend can access files via URL (e.g., `http://api.domain.com/files/so/tp1.pdf`).
- **Endpoints Required:**
  - `GET /api/:subjectId` -> Reads and returns the content of `data/:subjectId.json`.
  - `POST /api/:subjectId` -> Receives the full JSON object and **overwrites** the existing `data/:subjectId.json` file using the `fs` module.
  - `POST /api/:subjectId/upload` -> Handles file uploads (using `multer`) and saves them to `/public/files/:subjectId/`.
- **Security:** - Simple middleware to check a custom header (e.g., `x-admin-password`) against a `.env` variable.

## 2. The Frontend (Vite + React + Tailwind)
- **Dynamic Routing:** The app reads the URL (e.g., `/so` or `/ayodc1`) to determine the `subjectId`.
- **Data Fetching:**
  - Uses a custom hook (e.g., `useSubjectData`) to fetch the JSON from the backend API.
  - **Important:** Must handle caching issues (e.g., adding a timestamp query param) so updates are seen immediately.
- **Admin Mode (The "Edit" Feature):**
  - When the professor clicks "Save", the app sends a `POST` request to the backend with the updated JSON.
  - When uploading a file, it sends a `multipart/form-data` request to the upload endpoint.

# Functional Requirements

Check the current structure of the pages

## 1. Student View (Read-Only)
- Modern, clean UI using Cards or Accordions for Units.
- **Video Player:** A smart modal that handles:
  - Local backend videos (e.g., `http://api.../video.mp4`).
  - YouTube embeds.
  - Google Drive embeds.

## 2. Professor View (Edit Mode)
- **WYSIWYG Feel:** Inline editing buttons ("Add Unit", "Upload File", "Delete Unit", "Delete File" "Edit Unit", "Edit File". Also, "Edit assignature Params (titulo, universidad, imagen, frase, novedades, Info de la materia. Fechas y calificaciones)").
- **Login:** A modal asking for the password. This password is sent in the headers for write operations.
- **Feedback:** Toast notifications on success/error (e.g., "Cambios guardados correctamente").

# Deliverables asked from Claude
1. **Backend Code:**
   - `server.js` setup with Express, `cors`, and `multer`.
   - The logic to read/write JSON files safely using `fs/promises`.
2. **Frontend Code:**
   - The API Service layer (functions to fetch, save, and upload).
   - The main `App.jsx` structure handling the dynamic routes.
3. **Project Structure:** A clear tree view of how the folders relate (Front vs Back).


Ask if you have any doubts
