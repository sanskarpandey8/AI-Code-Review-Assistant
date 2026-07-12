# 🤖 AI Code Review & Documentation Assistant

An AI-powered full-stack web application that analyzes source code, generates intelligent code reviews, explains complexity, creates documentation, suggests improvements, refactors code, and allows users to interact with the code using Google Gemini AI.

---

## 🚀 Features

- 📤 Upload source code files (.py, .cpp, .java, .js)
- 👀 Syntax-highlighted code preview
- 🤖 AI-powered code review using Google Gemini 2.5 Flash
- 📊 Overall code quality score
- 📖 Readability, Maintainability & Best Practices evaluation
- 🐞 Detects issues and code smells
- 💡 Suggests improvements
- ⏱️ Time Complexity Analysis
- 💾 Space Complexity Analysis
- 📝 Automatic documentation generation
- ✨ AI-generated refactored code
- ⚖️ Side-by-side Original vs Refactored code comparison
- 💬 AI Chat Assistant for asking questions about uploaded code
- 📄 Download AI Review Report as PDF
- 📋 One-click copy buttons
- 📱 Responsive modern UI

---

# 🛠️ Tech Stack

## Frontend

- React.js
- Tailwind CSS
- Axios
- React Syntax Highlighter
- Lucide React
- jsPDF
- jsPDF AutoTable

---

## Backend

- FastAPI
- Python
- LangChain
- Google Gemini 2.5 Flash
- Pydantic
- Uvicorn
- python-dotenv

---

# 📂 Project Structure

```
AI-Code-Assistant
│
├── backend
│   ├── app
│   │   ├── api
│   │   ├── prompts
│   │   ├── schemas
│   │   ├── services
│   │   ├── main.py
│   │   └── ...
│   ├── uploads
│   └── requirements.txt
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   └── ...
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/AI-Code-Assistant.git

cd AI-Code-Assistant
```

---

# Backend Setup

```bash
cd backend

python -m venv .venv
```

### Windows

```bash
.venv\Scripts\activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder.

```env
GOOGLE_API_KEY=YOUR_GEMINI_API_KEY
```

Run Backend

```bash
python -m uvicorn app.main:app --reload
```

Backend runs at

```
http://127.0.0.1:8000
```

Swagger Docs

```
http://127.0.0.1:8000/docs
```

---

# Frontend Setup

```bash
cd frontend

npm install
```

Run

```bash
npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# 🔄 Application Workflow

1. Upload a source code file.
2. Preview uploaded code.
3. Click **Analyze with AI**.
4. Gemini AI reviews the code.
5. View:
   - Code Quality Score
   - Summary
   - Issues
   - Improvements
   - Time Complexity
   - Space Complexity
   - Documentation
   - Refactored Code
6. Compare original and AI-refactored code.
7. Ask follow-up questions using the AI Chat Assistant.
8. Download the complete AI Review Report as PDF.

---



# 📡 API Endpoints

## Upload File

```
POST /upload/
```

---

## Analyze Code

```
POST /analyze/
```

---

## AI Chat

```
POST /chat/
```

---

## Health Check

```
GET /health
```

---

# 💡 Future Improvements

- GitHub Repository Analysis
- Drag & Drop Upload
- User Authentication
- Analysis History
- Dark Mode
- Multi-language Translation
- Unit Test Generation
- Docker Support
- CI/CD Pipeline
- Cloud Deployment

---

# 🎯 Learning Outcomes

This project helped me learn:

- Full Stack Development
- REST API Development
- FastAPI
- React State Management
- LangChain Integration
- Google Gemini API
- Prompt Engineering
- File Handling
- Syntax Highlighting
- PDF Generation
- AI-assisted Software Engineering
- Responsive UI Design

---

# 👨‍💻 Author

**Sanskar Pandey**

B.Tech Computer Science Engineering

---

# 📄 License

This project is licensed under the MIT License.
