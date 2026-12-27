# IIT-INNOTRACK

### Full-Stack Web Application | React.js | Node.js | Express.js | MongoDB

IIT-INNOTRACK is a full-stack web application developed to provide a platform for parameter-based predictions, user authentication, and prediction history management.

The project combines a modern React frontend with a Node.js and Express backend, using MongoDB for data storage.

## 👨‍🎓 About the Developer

**Kuncham Ramu**

B.Tech Undergraduate – Computer Science and Engineering  
Indian Institute of Technology (ISM), Dhanbad

I am a CSE undergraduate interested in software technologies, full-stack development, database systems, and building practical applications to solve real-world problems.

## 🚀 Project Overview

IIT-INNOTRACK provides an interactive platform where authenticated users can work with prediction-related parameters, view prediction results, and maintain their prediction history.

The application is structured with separate frontend and backend components to support modularity, maintainability, and scalability.

## ✨ Key Features

- **User Authentication:** User registration and login functionality.
- **Email Verification:** Email-based account verification.
- **Password Management:** Forgot password and password reset functionality.
- **Interactive Dashboard:** Centralized user dashboard.
- **Parameter Input:** Interface for entering prediction parameters.
- **Prediction Management:** Save and retrieve prediction results.
- **Prediction History:** Access previously generated predictions.
- **History Management:** Clear saved prediction records.
- **Protected Routes:** Token-based authentication and verification.

## 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Zustand
- React Router
- Axios
- Framer Motion
- GSAP
- Three.js

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Cookie Parser

### Email Integration
- Mailtrap
- Nodemailer

## 📂 Project Structure

```text
IIT-INNOTRACK/
│
├── backend/
│   ├── controllers/
│   ├── db/
│   ├── mailtrap/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── index.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── store/
│       └── utils/
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/24je0643/IIT-INNOTRACK.git
```

### 2. Navigate to the Project

```bash
cd IIT-INNOTRACK
```

### 3. Install Backend Dependencies

```bash
npm install
```

### 4. Install Frontend Dependencies

```bash
npm install --prefix frontend
```

### 5. Configure Environment Variables

Create the required `.env` configuration based on the environment variables used in the backend source code.

Do not upload database credentials, JWT secrets, email credentials, or other sensitive information to GitHub.

### 6. Start the Backend

```bash
node backend/index.js
```

### 7. Start the Frontend

Open another terminal and execute:

```bash
npm run dev --prefix frontend
```

Open the local URL provided by Vite in your browser.

## 📚 Learning Outcomes

Through this project, I explored and practised:

- Full-stack web application architecture.
- REST API development using Express.js.
- Database integration using MongoDB and Mongoose.
- Authentication and authorization mechanisms.
- React component-based development.
- State management using Zustand.
- Frontend and backend integration.
- Prediction data storage and retrieval.

## 👨‍💻 Developer

**Kuncham Ramu**  
B.Tech – Computer Science and Engineering  
Indian Institute of Technology (ISM), Dhanbad

GitHub: https://github.com/24je0643

**Repository:** https://github.com/24je0643/IIT-INNOTRACK

---

*Learning, building, and exploring technology through practical projects.*
