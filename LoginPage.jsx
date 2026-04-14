import { useState } from "react";
import { theme } from "../data/mockData";
import { Input, Btn, Alert } from "../components/UI";

export default function LoginPage({ onLogin }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotMsg, setForgotMsg]     = useState("");

  const handleLogin = () => {
    if (email === "admin@greenleaf.ac.ke" && password === "admin123") {
      onLogin({ name: "Sarah Akinyi", role: "Principal", email });
    } else {
      setError("Invalid credentials. Try admin@greenleaf.ac.ke / admin123");
    }
  };

  const handleForgot = () => {
    if (forgotEmail.includes("@greenleaf")) {
      setForgotMsg(`✅ Password reset link sent to ${forgotEmail}. Check your inbox.`);
    } else {
      setForgotMsg("❌ Please enter a valid school email (must contain @greenleaf).");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(135deg, ${theme.primaryDark} 0%, ${theme.primary} 55%, ${theme.primaryLight} 100%)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', sans-serif", padding: 24, position: "relative", overflow: "hidden",
    }}>
      {/* decorative circles */}
      <div style={{ position: "absolute", top: -120, right: -80, width: 380, height: 380, borderRadius: "50%", background: "rgba(76,202,122,0.08)" }} />
      <div style={{ position: "absolute", bottom: -100, left: -60, width: 300, height: 300, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />

      <div style={{
        background: "white", borderRadius: 24, padding: "48px 42px",
        width: "100%", maxWidth: 440,
        boxShadow: "0 32px 80px rgba(0,0,0,0.25)", position: "relative",
      }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{
            width: 72, height: 72, borderRadius: "50%",
            background: `linear-gradient(135deg, ${theme.primaryDark}, ${theme.primaryLight})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 32, margin: "0 auto 16px",
            boxShadow: `0 8px 24px ${theme.primary}55`,
          }}>🏫</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: theme.primaryDark, margin: "0 0 4px" }}>GreenLeaf School</h1>
          <p style={{ color: theme.textMuted, fontSize: 13, margin: 0 }}>Management Information System</p>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: theme.border, marginBottom: 28 }} />

        {!showForgot ? (
          <>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: theme.primaryDark, marginBottom: 20 }}>Sign In</h2>
            {error && <Alert type="error">{error}</Alert>}
            <Input label="School Email" value={email} onChange={setEmail} type="email" placeholder="admin@greenleaf.ac.ke" />
            <Input label="Password" value={password} onChange={setPassword} type="password" placeholder="••••••••" />
            <Btn onClick={handleLogin} style={{ width: "100%", padding: "12px", fontSize: 15, marginBottom: 12 }}>
              Sign In →
            </Btn>
            <button onClick={() => setShowForgot(true)} style={{
              width: "100%", background: "none", border: `1px solid ${theme.border}`,
              borderRadius: 8, padding: "10px", fontSize: 13, color: theme.textMuted,
              cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
            }}>🔒 Forgot / Change Password</button>
            <div style={{ textAlign: "center", marginTop: 18, fontSize: 11, color: theme.textMuted, padding: "10px", background: theme.bg, borderRadius: 8 }}>
              Demo: <strong>admin@greenleaf.ac.ke</strong> / <strong>admin123</strong>
            </div>
          </>
        ) : (
          <>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: theme.primaryDark, marginBottom: 8 }}>Change Password</h2>
            <p style={{ fontSize: 13, color: theme.textMuted, marginBottom: 20 }}>
              Enter your school email and we'll send you a secure password reset link.
            </p>
            {forgotMsg && (
              <Alert type={forgotMsg.startsWith("✅") ? "success" : "error"}>{forgotMsg}</Alert>
            )}
            <Input label="School Email Address" value={forgotEmail} onChange={setForgotEmail} type="email" placeholder="your@greenleaf.ac.ke" />
            <Btn onClick={handleForgot} style={{ width: "100%", padding: "12px", marginBottom: 10 }}>
              Send Reset Link
            </Btn>
            <button onClick={() => { setShowForgot(false); setForgotMsg(""); setForgotEmail(""); }} style={{
              width: "100%", background: "none", border: "none",
              color: theme.textMuted, fontSize: 13, cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif", padding: 8,
            }}>← Back to Login</button>
          </>
        )}
      </div>
    </div>
  );
}
