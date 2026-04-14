import { theme } from "../data/mockData";

export function Card({ children, style = {} }) {
  return (
    <div style={{ background: "white", borderRadius: 14, padding: 24, boxShadow: theme.shadow, border: `1px solid ${theme.border}`, ...style }}>
      {children}
    </div>
  );
}

export function Btn({ children, onClick, color = "primary", size = "md", style = {} }) {
  const colors = {
    primary: { bg: theme.primary, text: "white", border: "none" },
    accent: { bg: theme.accent, text: theme.primaryDark, border: "none" },
    danger: { bg: theme.danger, text: "white", border: "none" },
    ghost: { bg: "transparent", text: theme.primary, border: `1px solid ${theme.primary}` },
    warning: { bg: theme.warning, text: "white", border: "none" },
  };
  const c = colors[color] || colors.primary;
  return (
    <button onClick={onClick} style={{
      padding: size === "sm" ? "5px 12px" : "9px 20px",
      background: c.bg, color: c.text, border: c.border,
      borderRadius: 8, fontSize: size === "sm" ? 12 : 13,
      fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
      transition: "opacity 0.15s", ...style
    }}
      onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
      onMouseLeave={e => e.currentTarget.style.opacity = "1"}
    >
      {children}
    </button>
  );
}

export function Input({ label, value, onChange, type = "text", placeholder = "", style = {} }) {
  return (
    <div style={{ marginBottom: 14, ...style }}>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: theme.textMuted, marginBottom: 4 }}>{label}</label>}
      <input
        type={type} value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{ width: "100%", padding: "9px 12px", border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 13, outline: "none", fontFamily: "'DM Sans', sans-serif", background: "white" }}
      />
    </div>
  );
}

export function Select({ label, value, onChange, options = [] }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: theme.textMuted, marginBottom: 4 }}>{label}</label>}
      <select value={value} onChange={e => onChange(e.target.value)} style={{ width: "100%", padding: "9px 12px", border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 13, outline: "none", background: "white", fontFamily: "'DM Sans', sans-serif" }}>
        {options.map(o => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}
      </select>
    </div>
  );
}

export function Modal({ title, children, onClose }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "white", borderRadius: 16, padding: 28, width: 500, maxHeight: "85vh", overflowY: "auto", boxShadow: "0 24px 60px rgba(0,0,0,0.3)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: theme.primaryDark }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, color: theme.textMuted, cursor: "pointer" }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function StatCard({ icon, label, value, color = theme.primary, sub }) {
  return (
    <Card style={{ display: "flex", alignItems: "center", gap: 16, flex: 1, minWidth: 160 }}>
      <div style={{ width: 52, height: 52, borderRadius: 14, background: color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 24, fontWeight: 700, color, fontFamily: "'Playfair Display', serif", lineHeight: 1.2 }}>{value}</div>
        <div style={{ fontSize: 12, color: theme.textMuted }}>{label}</div>
        {sub && <div style={{ fontSize: 11, color: theme.primaryLight, marginTop: 2 }}>{sub}</div>}
      </div>
    </Card>
  );
}

export function PageWrapper({ children }) {
  return <div style={{ padding: 28 }}>{children}</div>;
}

export function SectionTitle({ children }) {
  return <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: theme.primaryDark, marginBottom: 16 }}>{children}</h3>;
}

export function Badge({ children, type = "green" }) {
  const colors = {
    green: { bg: "#d1fae5", color: "#065f46" },
    yellow: { bg: "#fef3c7", color: "#92400e" },
    red: { bg: "#fee2e2", color: "#991b1b" },
    blue: { bg: "#dbeafe", color: "#1e40af" },
    gray: { bg: "#f3f4f6", color: "#6b7280" },
  };
  const c = colors[type] || colors.green;
  return (
    <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: c.bg, color: c.color }}>{children}</span>
  );
}

export function TabBar({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 24 }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{
          padding: "7px 16px", borderRadius: 8, border: "none", cursor: "pointer",
          background: active === t.id ? theme.primary : theme.bg,
          color: active === t.id ? "white" : theme.text,
          fontSize: 12, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
          border: active === t.id ? "none" : `1px solid ${theme.border}`
        }}>{t.label}</button>
      ))}
    </div>
  );
}

export function Table({ headers, children }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} style={{ background: theme.primaryDark, color: "white", padding: "10px 14px", textAlign: "left", fontWeight: 500, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function TR({ children, onClick }) {
  return (
    <tr onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}
      onMouseEnter={e => e.currentTarget.style.background = "#f0fdf4"}
      onMouseLeave={e => e.currentTarget.style.background = ""}
    >{children}</tr>
  );
}

export function TD({ children, style = {} }) {
  return <td style={{ padding: "10px 14px", borderBottom: `1px solid ${theme.border}`, fontSize: 13, ...style }}>{children}</td>;
}

export function ProgressBar({ value, max = 100, color }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const barColor = color || (pct >= 75 ? theme.primary : pct >= 50 ? theme.warning : theme.danger);
  return (
    <div style={{ background: theme.bg, borderRadius: 6, height: 8, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: barColor, borderRadius: 6, transition: "width 0.6s ease" }} />
    </div>
  );
}

export function Alert({ type = "info", children }) {
  const styles = {
    info: { bg: "#dbeafe", border: "#93c5fd", color: "#1e40af" },
    warning: { bg: "#fef3c7", border: "#fcd34d", color: "#92400e" },
    error: { bg: "#fee2e2", border: "#fca5a5", color: "#991b1b" },
    success: { bg: "#d1fae5", border: "#6ee7b7", color: "#065f46" },
  };
  const s = styles[type];
  return (
    <div style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 8, padding: "10px 14px", fontSize: 12, color: s.color, marginBottom: 16 }}>
      {children}
    </div>
  );
}
