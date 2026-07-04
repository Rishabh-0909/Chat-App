# 💬 Realtime Chat Application

A full-stack real-time messaging application built with the MERN stack, featuring live chat, online presence tracking, and secure authentication.

## Overview

This project implements a real-time chat platform from the ground up, focusing on core engineering fundamentals: JWT-based authentication, WebSocket-driven real-time communication, and clean state management on the frontend.

## Tech Stack

**Frontend:** React, Zustand (state management), TailwindCSS, DaisyUI, Socket.io-client

**Backend:** Node.js, Express, MongoDB (Mongoose), Socket.io, JWT, bcrypt

**Other:** Cloudinary (image uploads), cookie-based session handling

## Features

- 🔐 Authentication & Authorization — secure signup/login/logout with JWT stored in httpOnly cookies, password hashing via bcrypt
- ⚡ Real-time messaging — instant message delivery using Socket.io
- 🟢 Online presence tracking — live online/offline status for connected users
- 🖼️ Image sharing — upload and share images in chat via Cloudinary
- 🗂️ Global state management — Zustand for auth state, chat state, and socket connection
- 🛡️ Error handling — consistent error handling across both client and server

## Getting Started

### Prerequisites
- Node.js
- MongoDB Atlas account (or local MongoDB instance)
- Cloudinary account (for image uploads)

### Installation

```bash
git clone https://github.com/<your-username>/mern-chat-app.git
cd mern-chat-app

cd backend
npm install

cd ../frontend
npm install
```

### Running Locally

```bash
# Backend (from /backend)
npm run dev

# Frontend (from /frontend)
npm run dev
```

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## License

This project is open source and available under the [MIT License](LICENSE).