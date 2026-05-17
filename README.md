# QuickChat – Full Stack Chat Application

QuickChat is a real-time full-stack chat application built with React, Node.js, Express, MongoDB, and Socket.IO. The project supports user authentication, profile management, real-time messaging, and online user tracking.

## Features

* Real-time messaging using Socket.IO
* User authentication with JWT
* Secure password hashing with bcrypt
* Online/offline user status tracking
* User profile management
* Cloudinary image upload support
* Responsive modern UI with React + Tailwind CSS
* REST API backend with Express
* MongoDB database integration using Mongoose

---

# Tech Stack

## Frontend

* React 19
* Vite
* React Router DOM
* Tailwind CSS
* Axios
* React Hot Toast
* Socket.IO Client

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* Socket.IO
* JWT Authentication
* bcryptjs
* Cloudinary

---

# Project Structure

```bash
QuickChat-Full-Stack/
│
├── client/                 # Frontend React application
│   ├── src/
│   ├── public/
│   ├── context/
│   └── package.json
│
├── server/                 # Backend Express server
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── lib/
│   └── package.json


```

---


# Socket.IO Functionality

The application uses Socket.IO for:

* Real-time chat updates
* Online user tracking
* Instant message delivery
* Live user connection handling

---

# Authentication Flow

* Users register/login using JWT authentication
* Passwords are securely hashed using bcryptjs
* Protected routes are implemented on both frontend and backend
* Auth middleware validates user sessions

---

# API Routes

## Authentication Routes

```bash
/api/auth
```

## Message Routes

```bash
/api/messages
```

## Status Route

```bash
/api/status
```

---



# Future Improvements

* Group chat support
* Message notifications
* File sharing
* Message reactions
* Typing indicators
* Chat search functionality
* Dark mode
