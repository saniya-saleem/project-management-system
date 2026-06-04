# Mini Project Management System

A Full Stack Project Management application built with FastAPI (Backend) and Next.js (Frontend).

## 🏗 Architecture
This project follows a decoupled client-server architecture:
- **Backend (FastAPI):** A robust, asynchronous Python web framework providing RESTful APIs. It uses SQLAlchemy for ORM, Alembic for database migrations, and JWT for secure stateless authentication.
- **Frontend (Next.js):** A modern React framework for building fast, SEO-friendly user interfaces. It uses TailwindCSS for responsive and beautiful styling, and Axios for API communication.
- **Database (PostgreSQL):** A powerful open-source relational database to store users, projects, and tasks reliably.

## ⚙️ Environment Variables
Create a `.env` file in the `backend` folder and set the following values, or copy from `.env.example`:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/project_management_db
SECRET_KEY=your_super_secret_key
```

## 📊 Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    USERS {
        int id PK
        string name
        string email
        string password_hash
        string role
    }
    PROJECTS {
        int id PK
        string name
        string description
        int created_by FK
    }
    TASKS {
        int id PK
        string title
        string description
        string status
        int project_id FK
        int assigned_to FK
        date due_date
    }

    USERS ||--o{ PROJECTS : "creates"
    USERS ||--o{ TASKS : "assigned to"
    PROJECTS ||--o{ TASKS : "contains"
```

## 🚀 Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` directory.
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure Database:
   - Ensure PostgreSQL is running.
   - Create a `.env` file in the `backend` directory and add:
     ```
     DATABASE_URL=postgresql://postgres:password@localhost:5432/project_management_db
     SECRET_KEY=your_super_secret_key
     ```
5. Run Database Migrations:
   ```bash
   alembic upgrade head
   ```
6. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   *The API will be available at `http://localhost:8000` (Swagger UI at `http://localhost:8000/docs`).*

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   *The application will be available at `http://localhost:3000`.*

## 📖 API Documentation
Once the backend is running, you can view the automatically generated Swagger API documentation by navigating to [http://localhost:8000/docs](http://localhost:8000/docs).
