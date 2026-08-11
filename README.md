EAMCET AI Counselor Dashboard
A simple web app for an EAMCET counseling dashboard with an AI chatbot panel and a working backend API.

Features
Modern dashboard layout
AI chatbot area for student counseling questions
Express backend server
Chat route connected to Retell API if a valid key is present
Local fallback reply system when no key is configured
Ready to run on localhost
Project Structure
index.html — main dashboard page
project.html — redirect page
server.js — Express backend and API
.env — environment variables
package.json — project dependencies and scripts
Setup
Open the project folder.
Install dependencies:
npm install
Start the app:
npm start
Open in browser:
http://localhost:3000
Environment Variables
Create a .env file with:
RETELL_API_KEY=your_key_here
RETELL_AGENT_ID=your_agent_id_here
RETELL_LLM_ID=llm_3e3a4cc6770959dd5e62938aa402
PORT=3000

Notes
If the Retell API key is missing or invalid, the app falls back to local rule-based responses.
The dashboard is intended for EAMCET / college counseling use and can be customized further.
License
This project is for educational/demo use.
