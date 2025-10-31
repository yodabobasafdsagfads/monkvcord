# Discord-Inspired Chat App (Vite + React + Firebase)

This is a Discord-inspired real-time chat app starter using React (Vite), Tailwind CSS, and Firebase (Auth, Firestore, Realtime DB, Storage).

## Setup

1. Unzip the project and `cd` into the folder.
2. Run `npm install`.
3. In `src/firebase/config.js` replace the placeholder values with your Firebase config values.
4. Enable **Authentication** (Google & Email/Password), **Firestore**, **Realtime Database**, and **Storage** in your Firebase console.
5. (Optional) Update Firestore / Realtime DB / Storage security rules before going to production.
6. Run `npm run dev` to start the dev server.

## Features included

- Channels collection + messages per channel
- Real-time messages via Firestore listeners
- Presence tracking using Realtime Database
- Google Sign-In and email/password support (Firebase).
- File uploads stored in Firebase Storage
- Theme toggle (dark/light)

Enjoy!

