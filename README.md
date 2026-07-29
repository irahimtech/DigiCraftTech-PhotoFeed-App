# 📸 DigiCraftTech-PhotoFeed-App

A modern, full-stack image sharing application built using the MERN stack. Users can seamlessly create posts by uploading an image along with a caption, which are instantly published to a global, beautifully styled grid feed.

This repository houses both the frontend and backend architectures.

---

## ✨ Features

- **Dynamic Photo Feed:** An interactive grid gallery displaying images and text captions beautifully.
- **Instant Media Upload:** Fast post creation supporting direct image uploads and database recording.
- **Professional UX Components:** Built-in glassmorphism loading overlays, smooth scaling effects, and full responsive design.
- **Robust Storage Solution:** Integrates **Multer** and **ImageKit API** for secure, memory-cached cloud asset management.
- **Smart DB Routing:** Implements fallback DNS lookup servers (`8.8.8.8` / `1.1.1.1`) inside Mongoose configuration to bypass slow network errors.

---

## 🛠️ Tech Stack

### Frontend
- **React.js** (Functional Components & Hooks)
- **React Router DOM** (Single Page Routing)
- **Tailwind CSS v4** (Modern utility-first styling)
- **Axios** (API requests handler)

### Backend
- **Node.js** & **Express.js**
- **MongoDB** via **Mongoose** (Database)
- **Multer** (Buffer stream file parsing)
- **ImageKit Node SDK** (Cloud asset storage)

---

## 📂 Architecture Overview

```text
├── backend/
│   ├── src/
│   │   ├── db/db.js                  # Stable Database connection with manual DNS tuning
│   │   ├── models/post.model.js     # Mongoose Post model structure
│   │   ├── services/storage.service # ImageKit base64 stream image uploading logic
│   │   └── app.js                   # Express configuration, cors setups & routes
│   ├── server.js                    # Server orchestration file
│   └── .env                         # Server environment configs (git ignored)
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Feed.jsx             # Grid container mapping existing posts
│   │   │   └── Createpost.jsx       # Interactive multipart form with layout animations
│   │   ├── App.jsx                  # Virtual DOM navigation entry routes
│   │   ├── main.jsx                 # Strict mode root renderer
│   │   └── index.css                # Tailwind base injection
│   └── index.html
```

---

## 🚀 Installation & Setup Guides

### 1. Prerequisites
Ensure you have **Node.js** and **MongoDB** installed on your workstation.

### 2. Backend Config Setup
Navigate to your backend subdirectory and setup dependencies:
```bash
cd backend
npm install
```

Create a `.env` file in the root of your `backend/` folder and insert your credentials:
```env
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Execute the live server daemon:
```bash
node server.js
```
*Your backend service will initialize on `http://localhost:3000`.*

### 3. Frontend Setup
Navigate into your frontend subdirectory and initialize packages:
```bash
cd ../frontend
npm install
```

Boot up your local Vite development engine:
```bash
npm run dev
```

---

## 🔗 API Endpoint Catalog

| HTTP Method | Route | Description | Multipart Payload Data Type |
| :--- | :--- | :--- | :--- |
| **POST** | `/createpost` | Upload a new media post | `Image` (File Bin), `caption` (String) |
| **GET** | `/posts` | Pull all published global feeds | *None* |
