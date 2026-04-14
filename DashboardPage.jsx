import { MOCK_STUDENTS, MOCK_STAFF, MOCK_BOOKS, theme } from "../data/mockData";
import { Card, StatCard, PageWrapper, SectionTitle, Table, TR, TD, ProgressBar } from "../components/UI";

export default function DashboardPage() {
  const totalFees  = MOCK_STUDENTS.reduce((a, s) => a + s.fee,  0);
  const collected  = MOCK_STUDENTS.reduce((a, s) => a + s.paid, 0);
  const pending    = totalFees - collected;
  const pct        = Math.round((collected / totalFees) * 100);

  const classCount = MOCK_STUDENTS.reduce((acc, s) => {
    acc[s.class] = (acc[s.class] || 0) + 1;
    return acc;
  }, {});

  const catCount = {
    Regular:   MOCK_STUDENTS.filter(s => s.category === "Regular").length,
    Sponsored: MOCK_STUDENTS.filter(s => s.category === "Sponsored").length,
    Bursary:   MOCK_STUDENTS.filter(s => s.category === "Bursary").length,
  };

  return (
    <PageWrapper>
      {/* Top KPI row */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 28 }}>
        <StatCard icon="👨‍🎓" label="Total Students"  value={MOCK_STUDENTS.length} color={theme.primary} />
        <StatCard icon="👨‍🏫" label="Total Staff"     value={MOCK_STAFF.length}    color={theme.info}    />
        <StatCard icon="📖"   label="Library Books"  value={MOCK_BOOKS.reduce((a,b)=>a+b.copies,0)} color={theme.warning} />
        <StatCard icon="💰"   label="Fee Collection" value={`${pct}%`} color={theme.accent} sub={`KES ${collected.toLocaleString()} / ${totalFees.toLocaleString()}`} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 20, marginBottom: 20 }}>
        {/* Fee analysis */}
        <Card>
          <SectionTitle>Fee Collection Analysis</SectionTitle>
          <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
            {[
              ["Total Expected", `KES ${totalFees.toLocaleString()}`, theme.primaryDark],
              ["Collected",      `KES ${collected.toLocaleString()}`, theme.primary],
              ["Outstanding",    `KES ${pending.toLocaleString()}`,   theme.danger],
            ].map(([label, val, col]) => (
              <div key={label} style={{ flex: 1, padding: "14px", background: col + "10", borderRadius: 10, borderLeft: `3px solid ${col}` }}>
                <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: col }}>{val}</div>
              </div>
            ))}
          </div>
          <ProgressBar value={collected} max={totalFees} color={`linear-gradient(90deg, ${theme.primary}, ${theme.accent})`} />
          <div style={{ textAlign: "right", fontSize: 11, color: theme.textMuted, marginTop: 6, marginBottom: 20 }}>{pct}% of total fees collected</div>

          <Table headers={["Student", "Class", "Expected", "Paid", "Balance"]}>
            {MOCK_STUDENTS.map(s => {
              const bal = s.fee - s.paid;
              return (
                <TR key={s.id}>
                  <TD style={{ fontWeight: 500 }}>{s.name}</TD>
                  <TD>{s.class}</TD>
                  <TD>KES {s.fee.toLocaleString()}</TD>
                  <TD>KES {s.paid.toLocaleString()}</TD>
                  <TD style={{ fontWeight: 700, color: bal > 0 ? theme.danger : theme.primary }}>KES {bal.toLocaleString()}</TD>
                </TR>
              );
            })}
          </Table>
        </Card>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Students by class */}
          <Card>
            <SectionTitle>Students by Class</SectionTitle>
            {Object.entries(classCount).map(([cls, count]) => (
              <div key={cls} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                  <span style={{ fontWeight: 500 }}>{cls}</span>
                  <span style={{ fontWeight: 600, color: theme.primary }}>{count}</span>
                </div>
                <ProgressBar value={count} max={MOCK_STUDENTS.length} color={theme.primaryLight} />
              </div>
            ))}
          </Card>

          {/* Fee category */}
          <Card>
            <SectionTitle>Fee Category Breakdown</SectionTitle>
            {[
              ["Regular",   catCount.Regular,   theme.primary],
              ["Sponsored", catCount.Sponsored,  theme.info],
              ["Bursary",   catCount.Bursary,    theme.warning],
            ].map(([cat, n, col]) => (
              <div key={cat} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, padding: "10px 14px", background: col + "14", borderRadius: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{cat}</span>
                <span style={{ fontWeight: 700, color: col, fontSize: 20, fontFamily: "'Playfair Display', serif" }}>{n}</span>
              </div>
            ))}
          </Card>

          {/* Recent notices */}
          <Card>
            <SectionTitle>Recent Notices</SectionTitle>
            {[
              ["Term 3 begins Jan 6", "2025-01-06"],
              ["Staff meeting Friday 3PM", "2024-12-13"],
              ["Fee deadline Dec 31", "2024-12-31"],
            ].map(([msg, date]) => (
              <div key={msg} style={{ padding: "8px 0", borderBottom: `1px solid ${theme.border}`, fontSize: 13 }}>
                <div style={{ fontWeight: 500, color: theme.primaryDark }}>{msg}</div>
                <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 2 }}>{date}</div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </PageWrapper>
  );
}
