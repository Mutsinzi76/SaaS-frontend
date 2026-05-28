# SaaS Frontend

This is the **public frontend** for the SaaS application. Built with React, it provides a user interface for authentication and dashboard functionality.

## Features

- User Authentication (Login/Register)
- Protected Routes
- JWT Token Management
- API Integration
- Responsive Design

## Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Mutsinzi76/saas-frontend.git
cd saas-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
# Edit with your backend API URL
```

4. Start development server:
```bash
npm start
```

App runs on `http://localhost:3000`

## Pages

- `/` or `/dashboard` - Main dashboard (protected)
- `/login` - Login page
- `/register` - Registration page

## API Integration

The app communicates with the backend API using axios. All requests include the JWT token in the Authorization header.

## Security

- Tokens stored in localStorage
- Automatic redirect on token expiration (401 error)
- CORS enabled for backend communication
- No secrets stored in frontend code

## Deployment

See deployment guide in the main repository.
