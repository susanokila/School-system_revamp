# GreenLeaf School Management System

## Project Structure

```
src/
├── App.jsx                         ← Main app + routing
├── data/
│   └── mockData.js                 ← All mock data & theme constants
├── components/
│   ├── UI.jsx                      ← Shared UI components (Card, Btn, Table, etc.)
│   └── Layout.jsx                  ← Sidebar + TopBar
└── pages/
    ├── LoginPage.jsx               ← Login + Change Password
    ├── DashboardPage.jsx           ← KPIs + Fee Analysis
    ├── StudentsPage.jsx            ← 8-tab student management
    ├── AcademicsPage.jsx           ← Timetable + Subjects + Calendar
    ├── ExamsPage.jsx               ← Exams + Grades + Analysis
    ├── HRPage.jsx                  ← Staff + Payroll + Leave + Appraisals
    ├── AttendancePage.jsx          ← Per-class attendance register
    ├── FinancePage.jsx             ← Fees + Transactions + Expenses + Budget
    └── OtherPages.jsx              ← Library, Materials, SMS, Reports,
                                       Extra-Curricular, Login Details
```

## Demo Login
- **Email:** admin@greenleaf.ac.ke
- **Password:** admin123

## MongoDB Collections (mapped from mock data)
- `students`       → MOCK_STUDENTS
- `staff`          → MOCK_STAFF
- `exams`          → MOCK_EXAMS
- `grades`         → MOCK_GRADES
- `books`          → MOCK_BOOKS
- `materials`      → MOCK_MATERIALS
- `smsMessages`    → MOCK_SMS
- `activities`     → MOCK_ACTIVITIES
- `transactions`   → MOCK_TRANSACTIONS

## Setup (Vite + React)

```bash
npm create vite@latest greenleaf -- --template react
cd greenleaf
npm install
# Replace src/ with the provided src/ folder
npm run dev
```

## Backend (Node + Express + MongoDB)
Replace the mock data imports with API calls to your Express endpoints.
Use Mongoose schemas matching the mock data shapes.
