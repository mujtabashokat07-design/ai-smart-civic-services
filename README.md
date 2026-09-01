# AI Smart Civic Services 🏙️🤖

An AI-powered civic complaint management system that helps citizens submit complaints and helps administrators organize, classify, and manage them.

## Project Overview

AI Smart Civic Services is designed to make the process of reporting civic problems easier.

A citizen can submit a complaint with text and optionally include an image and location. The system uses AI to classify the complaint, assign a priority, and generate a short summary.

Administrators can then review complaints, filter them, update their status, and view basic statistics.

## How It Works

```text
Citizen submits complaint
          ↓
AI analyzes the complaint
          ↓
Category + Priority + Summary
          ↓
Complaint saved in MongoDB
          ↓
Admin reviews the complaint
          ↓
Status can be updated
```

## AI Classification

The AI system classifies complaints into categories such as:

* Water
* Garbage
* Road
* Electricity
* Drainage
* Other

It also assigns a priority:

* Low
* Medium
* High
* Critical

A short summary is generated to make the complaint easier to understand.

The system also includes a keyword-based fallback so the application can still work when an AI API key is not available.

## Main Features

### Citizen Side

* Submit civic complaints
* Add optional images
* Capture current location
* Receive AI-generated classification
* View complaint information

### Admin Side

* Admin authentication
* View complaints
* Filter complaints
* Update complaint status
* View complaint statistics
* View uploaded images

## Tech Stack

### Frontend

* React
* Vite
* React Router
* Axios
* Chart.js

### Backend

* Node.js
* Express
* Mongoose
* Multer
* JWT
* bcryptjs

### Database

* MongoDB

### AI

* OpenAI
* Anthropic Claude

The AI provider can be selected through environment variables.

## Project Structure

```text
ai-smart-civic-services/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── scripts/
│   ├── uploads/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Local Setup

### Backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` and configure:

```text
MONGO_URI
JWT_SECRET
AI_PROVIDER
OPENAI_API_KEY
ANTHROPIC_API_KEY
ADMIN_EMAIL
ADMIN_PASSWORD
```

Create the admin account:

```bash
npm run seed:admin
```

Start the backend:

```bash
npm run dev
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will normally run on:

```text
http://localhost:5173
```

## Live Demo

Frontend deployment:

https://ai-smart-civic-services-seven.vercel.app/

The complete backend and database setup requires the appropriate environment variables and services.

## Security Considerations

The project includes:

* JWT authentication
* Password hashing with bcrypt
* Protected complaint status updates
* Environment variables for sensitive credentials
* Validation of AI output

## What I Learned

This project helped me work with a complete application rather than only a notebook.

I learned about:

* React frontend development
* REST APIs
* Node.js and Express
* MongoDB
* Authentication
* AI API integration
* File uploads
* Frontend/backend communication

## Future Improvements

* Deploy the complete backend
* Move uploaded images to cloud storage
* Add rate limiting
* Add pagination
* Improve admin permissions
* Add better complaint tracking
* Improve AI classification and validation

## Author

**Mujtaba Shokat**

Aspiring Data Scientist & AI Enthusiast
