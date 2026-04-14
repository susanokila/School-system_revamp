import { theme } from "../data/mockData";

const NAV_ITEMS = [
  { id: "dashboard",      icon: "⊞",  label: "Dashboard" },
  { id: "students",       icon: "👨‍🎓", label: "Students" },
  { id: "academics",      icon: "📚",  label: "Academics" },
  { id: "exams",          icon: "📝",  label: "Exams & Grades" },
  { id: "hr",             icon: "👥",  label: "Human Resources" },
  { id: "attendance",     icon: "✅",  label: "Attendance" },
  { id: "finance",        icon: "💰",  label: "Finance" },
  { id: "library",        icon: "📖",  label: "Library" },
  { id: "materials",      icon: "🗂️",  label: "Study Materials" },
  { id: "sms",            icon: "💬",  label: "SMS & Communication" },
  { id: "reports",        icon: "🖨️",  label: "Reports & Print" },
  { id: "extracurricular",icon: "🏆",  label: "Extra-Curricular" },
  { id: "login_details",  icon: "🔑",  label: "Login Details" },
];

export function Sidebar({ activePage, setPage, user }) {
  return (
    <div style={{
      width: 240, background: theme.bgSidebar, color: "white",
      display: "flex", flexDirection: "column", minHeight: "100vh",
      flexShrink: 0, position: "fixed", left: 0, top: 0, bottom: 0, overflowY: "auto",
    }}>
      {/* Logo */}
      <div style={{ padding: "22px 18px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 42, height: 42, borderRadius: "50%", background: theme.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🏫</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 15, color: theme.accent }}>GreenLeaf</div>
            <div style={{ fontSize: 10, color: "#7ab898", letterSpacing: 1.5, textTransform: "uppercase" }}>School System</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "10px 0" }}>
        {NAV_ITEMS.map(item => {
          const active = activePage === item.id;
          return (
            <button key={item.id} onClick={() => setPage(item.id)} style={{
              display: "flex", alignItems: "center", gap: 10,
              width: "100%", padding: "9px 18px",
              background: active ? "rgba(76,202,122,0.15)" : "transparent",
              border: "none", borderLeft: active ? `3px solid ${theme.accent}` : "3px solid transparent",
              color: active ? theme.accent : "#b0cec0",
              fontSize: 13, textAlign: "left", cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", fontWeight: active ? 600 : 400,
              transition: "all 0.18s",
            }}
              onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "white"; } }}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#b0cec0"; } }}
            >
              <span style={{ fontSize: 15, flexShrink: 0 }}>{item.icon}</span>
              <span style={{ fontSize: 12.5 }}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: "14px 18px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: theme.primaryLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>
            {user?.name?.charAt(0) || "U"}
          </div>
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontWeight: 600, color: "white", fontSize: 12, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: "#7ab898" }}>{user?.role}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TopBar({ title, subtitle, user, onLogout }) {
  const today = new Date().toLocaleDateString("en-KE", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "14px 28px", background: "white",
      borderBottom: `1px solid ${theme.border}`, position: "sticky", top: 0, zIndex: 10,
      boxShadow: "0 2px 8px rgba(15,61,32,0.06)",
    }}>
      <div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: theme.primaryDark, margin: 0 }}>{title}</h1>
        {subtitle && <div style={{ fontSize: 12, color: theme.textMuted, marginTop: 1 }}>{subtitle}</div>}
      </div>
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        <div style={{ fontSize: 12, color: theme.textMuted, display: "flex", alignItems: "center", gap: 6 }}>
          <span>📅</span>{today}
        </div>
        <button onClick={onLogout} style={{
          padding: "6px 16px", background: "#fee2e2", color: "#991b1b",
          border: "1px solid #fca5a5", borderRadius: 8, fontSize: 12,
          fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
        }}>Logout</button>
      </div>
    </div>
  );
}
