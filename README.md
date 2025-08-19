# 📝 Exam Taking Application (LeadMasters AI Assessment)

## 📌 Project Overview
This is a **full-stack exam-taking app** built for LeadMasters AI fresher assessment.  

### Features:
- User Registration & Login with JWT
- Randomized Exam Questions (MCQs)
- Navigation (Next/Previous)
- Countdown Timer with Auto-submit
- Submit Exam → Score Calculation
- Result Display Page

---

## 🛠 Tech Stack
- **Frontend:** React.js  
- **Backend:** Node.js + Express.js  
- **Database:** MongoDB Atlas  

---

## 🚀 Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/exam-app.git
cd exam-app
```

---

### 2. Backend Setup
```bash
cd backend
npm install
```

Create `.env` file in `backend/`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=supersecretkey
```

Seed sample questions into DB:
```bash
node src/seed.js
```

Start backend:
```bash
npm run dev
```
Backend runs at 👉 `http://localhost:5000`

---

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

Start frontend:
```bash
npm start
```
Frontend runs at 👉 `http://localhost:8001`

---

## 📬 API Endpoints

### Auth
- `POST /api/auth/register` → Register new user  
- `POST /api/auth/login` → Login & get JWT token  

### Exam
- `GET /api/exam/start` → Fetch random questions (JWT required)  
- `POST /api/exam/submit` → Submit answers & get score  

---

## 🧪 Postman Collection
- Import `LeadMastersExam.postman_collection.json` (included in repo)  
- Contains sample requests for **Register, Login, Start Exam, Submit Exam**  

---

## ✅ Deliverables
- Full-stack app (frontend + backend)  
- Seed script to insert sample questions  
- Postman collection for API testing  
- Public GitHub repo with setup instructions  
