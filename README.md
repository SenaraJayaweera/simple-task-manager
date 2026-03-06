# Simple Task Manager

A full-stack web application to manage tasks with create, read, update, and delete (CRUD) functionality.

---

## Features
- Add, edit, and delete tasks
- Mark tasks as Completed or Pending
- Tasks displayed with Title, Description, Status, and Created Date
- Tasks sorted by latest created first
- Responsive UI using React and Tailwind CSS
- Backend RESTful API with Node.js, Express, and MongoDB

---

## Setup Instructions

### 1. Clone Repository
```bash
git clone https://github.com/SenaraJayaweera/simple-task-manager.git
cd simple-task-manager
```
### Backend
1. Navigate to backend folder:
```bash
cd backend
```
2. Install dependencies:
```bash
npm install
```
3. Create a .env file inside backend/:

PORT=5000
MONGO_URI=mongodb+srv://SNJ:Senara2002@cluster0.t3le576.mongodb.net/?appName=Cluster0
JWT_SECRET=53b1b0203a94bd4e4cbff3dc96bab5301c6281fe83226a6aef71e9ca03c32286c65efced896b36d01b9977bd39937e2b4a6e12222af41db6d864313ef95d4727

4. Run backend server:
```bash
npm run dev
```

### Frontend
1. 1. Navigate to frontend folder:
```bash
cd frontend
```
2. Install dependencies:
```bash
npm install
```
3. Start the frontend:
```bash
npm run dev
```
4. Open Browser at http://localhost:5173/