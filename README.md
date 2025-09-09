# 📱 Real-Time Chat Application with Socket.IO

A simple, real-time chat application built using **Node.js**, **Express**, and **Socket.IO** that allows multiple users to join chat rooms, exchange messages in real-time, and see a live user list.

---

## 🚀 Features

- ✅ Join any named chat room
- ✅ Real-time messaging between users in the same room
- ✅ Dynamic user list showing currently active users in the room
- ✅ Notifications when users join or leave the room
- ✅ Simple, clean, and responsive front-end interface

---

## 🎯 Project Structure

/chat-app/
│
├── /public/
│ ├── index.html # Frontend HTML
│ ├── styles.css # CSS styles
│ └── script.js # Client-side JavaScript (Socket.IO client)
│
├── server.js # Backend Express + Socket.IO server
├── package.json # Node.js dependencies and scripts
└── README.md 



---

## ⚡ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/chat-app.git
cd chat-app

---

## ⚡ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/chat-app.git
cd chat-app
npm install
npm start


🧱 How it Works

The user enters a username and room name.

Upon clicking "Join", the client connects to the server via Socket.IO.

Messages typed are broadcast in real-time to other users in the same room.

User list and join/leave notifications are dynamically updated in all clients.

🎨 Frontend Overview

HTML: Input fields for username, room, and message text.

CSS: Simple responsive styling for chat layout.

JavaScript (Client): Handles:

Emitting joinRoom and message events

Listening for updates: messages, user connected/disconnected, and updated user list