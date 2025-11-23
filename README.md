SmartEmailAssistant


Website : https://smart-email-assistant-pearl.vercel.app/

SmartEmailAssistant is an AI-powered tool that helps users generate quick, professional email replies. It is available as both a web application and a browser extension, providing flexibility for different workflows.

Features

Generate instant email replies using Google Gemini API.

Available as:

Web app – paste your email, select tone, and get a reply instantly.

Browser extension – works directly in Microsoft Edge; generates replies with one click inside your email interface.

Supports different email tones, with Professional as the default.

Minimal user effort – no manual copying or pasting required.

Real-time backend processing via Spring Boot.

How It Works

User provides an email prompt either through the web interface or browser extension.

Backend (Spring Boot) receives the prompt and formats it for Google Gemini API.

Google Gemini API generates an email reply based on the prompt.

Backend sends the reply back to the frontend.

User can instantly review, adjust the tone, and send the email.

Tech Stack

Frontend:

React (with Vite)

Tailwind CSS

Backend:

Spring Boot

Google Gemini API

Deployment / Platforms:
Frontend is Deployed on Versel
Backend is Deployes on Render

Microsoft Edge browser extension

Web App Usage

Visit the web application.

Paste the email you want a reply for.

Select the tone (Professional by default).

Click Generate to receive the AI-generated reply.

Copy or send the reply directly.

Browser Extension Usage

Install the extension in Microsoft Edge.

Open any email in your inbox.

Click the AI Reply button in the reply interface.

Choose the tone (default: Professional).

Click Generate – the reply appears instantly.

Review and press Send – no manual copying required.

Installation
Web Application

Clone the repository:

git clone https://github.com/RaaZanPandey/Smart_Email_Assistant
cd SmartEmailAssistant


Install dependencies for frontend and backend:

# Frontend
cd Client

npm install

npm run dev

# Backend
cd Server

./mvnw spring-boot:run


Browser Extension
Browser Extension will be published soon.

Open any email, and the AI Reply button will appear automatically.
