import { useState } from "react";
import { theme } from "./data/mockData";

// Layout
import { Sidebar, TopBar } from "./components/Layout";

// Pages
import LoginPage        from "./pages/LoginPage";
import DashboardPage    from "./pages/DashboardPage";
import StudentsPage     from "./pages/StudentsPage";
import AcademicsPage    from "./pages/AcademicsPage";
import ExamsPage        from "./pages/ExamsPage";
import HRPage           from "./pages/HRPage";
import AttendancePage   from "./pages/AttendancePage";
import FinancePage      from "./pages/FinancePage";
import {
  LibraryPage,
  StudyMaterialsPage,
  SMSPage,
  ExtraCurricularPage,
  ReportsPage,
  LoginDetailsPage,
} from "./pages/OtherPages";

// ── Page registry ──────────────────────────────────────────────────────────────
const PAGES = {
  dashboard:      { title: "Dashboard",               subtitle: "Welcome back — here's your school overview",  component: DashboardPage      },
  students:       { title: "Student Management",      subtitle: "Admit, manage and track all students",        component: StudentsPage       },
  academics:      { title: "Academics",               subtitle: "Timetables, subjects, and academic calendar", component: AcademicsPage      },
  exams:          { title: "Exams & Grades",          subtitle: "Schedule exams and record student grades",    component: ExamsPage          },
  hr:             { title: "Human Resources",         subtitle: "Staff management, payroll and leave",         component: HRPage             },
  attendance:     { title: "Manage Attendance",       subtitle: "Mark and track student attendance per class", component: AttendancePage     },
  finance:        { title: "Finance Management",      subtitle: "Fees, transactions, expenses and budget",     component: FinancePage        },
  library:        { title: "Library",                 subtitle: "Catalog, borrowing and return management",    component: LibraryPage        },
  materials:      { title: "Study Materials",         subtitle: "Upload and manage learning resources by grade",component: StudyMaterialsPage },
  sms:            { title: "SMS & Communication",     subtitle: "Send messages and manage parent contacts",    component: SMSPage            },
  reports:        { title: "Reports & Printout",      subtitle: "Generate and print all school reports",       component: ReportsPage        },
  extracurricular:{ title: "Extra-Curricular",        subtitle: "Activities, clubs, sports and events",        component: ExtraCurricularPage},
  login_details:  { title: "Login Details",           subtitle: "System credentials and access slips",         component: LoginDetailsPage   },
};

// ── Global styles ──────────────────────────────────────────────────────────────
const GLOBAL_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #root { height: 100%; }
  body { font-family: 'DM Sans', sans-serif; background: ${theme.bg}; color: ${theme.text}; -webkit-font-smoothing: antialiased; }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: ${theme.bg}; }
  ::-webkit-scrollbar-thumb { background: ${theme.accentSoft}; border-radius: 4px; }
  input, select, textarea, button { font-family: 'DM Sans', sans-serif; }
  a { text-decoration: none; }
  * { transition: background-color 0.15s ease; }
`;

export default function App() {
  const [user, setUser]   = useState(null);
  const [page, setPage]   = useState("dashboard");

  const handleLogin  = userData => { setUser(userData); setPage("dashboard"); };
  const handleLogout = ()       => { setUser(null);     setPage("dashboard"); };

  // Not logged in → show Login
  if (!user) {
    return (
      <>
        <style>{GLOBAL_STYLE}</style>
        <LoginPage onLogin={handleLogin} />
      </>
    );
  }

  const current = PAGES[page] || PAGES.dashboard;
  const PageComponent = current.component;

  return (
    <>
      <style>{GLOBAL_STYLE}</style>
      <div style={{ display:"flex", minHeight:"100vh" }}>
        {/* Sidebar — fixed left */}
        <Sidebar activePage={page} setPage={setPage} user={user} />

        {/* Main content area — offset by sidebar width */}
        <div style={{ flex: 1, marginLeft: 240, display:"flex", flexDirection:"column", minHeight:"100vh", overflow:"hidden" }}>
          <TopBar title={current.title} subtitle={current.subtitle} user={user} onLogout={handleLogout} />
          <main style={{ flex:1, overflowY:"auto" }}>
            <PageComponent />
          </main>
        </div>
      </div>
    </>
  );
}
