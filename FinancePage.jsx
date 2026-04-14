import { useState } from "react";
import { MOCK_STUDENTS, MOCK_TRANSACTIONS, theme } from "../data/mockData";
import { Card, Btn, StatCard, PageWrapper, SectionTitle, TabBar, Table, TR, TD, Badge, ProgressBar, Alert } from "../components/UI";

const TABS = [
  { id:"fees",         label:"Fee Status"    },
  { id:"transactions", label:"Transactions"  },
  { id:"expenses",     label:"Expenses"      },
  { id:"budget",       label:"Budget"        },
];

export default function FinancePage() {
  const [tab, setTab]                 = useState("fees");
  const [transactions, setTx]         = useState(MOCK_TRANSACTIONS);
  const [showPayModal, setShowPayModal]= useState(false);
  const [newPay, setNewPay]            = useState({ student:"", amount:"", method:"Mpesa" });

  const totalFees = MOCK_STUDENTS.reduce((a,s) => a+s.fee, 0);
  const collected = MOCK_STUDENTS.reduce((a,s) => a+s.paid, 0);
  const outstanding = totalFees - collected;
  const pct = Math.round((collected/totalFees)*100);

  return (
    <PageWrapper>
      <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:28 }}>
        <StatCard icon="💰" label="Expected"    value={`KES ${totalFees.toLocaleString()}`}  color={theme.primaryDark} />
        <StatCard icon="✅" label="Collected"   value={`KES ${collected.toLocaleString()}`}  color={theme.primary}     />
        <StatCard icon="⏳" label="Outstanding" value={`KES ${outstanding.toLocaleString()}`} color={theme.danger}      />
        <StatCard icon="📊" label="Collection %" value={`${pct}%`} color={theme.accent} sub={`${MOCK_STUDENTS.filter(s=>s.paid===s.fee).length} fully paid`} />
      </div>

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {/* FEES */}
      {tab === "fees" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
            <SectionTitle>Fee Status by Student</SectionTitle>
            <Btn size="sm" onClick={() => setShowPayModal(true)}>+ Record Payment</Btn>
          </div>
          {/* Progress bar */}
          <div style={{ marginBottom:20, padding:"14px 16px", background:theme.bg, borderRadius:12 }}>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:8 }}>
              <span style={{ fontWeight:600 }}>Overall Collection Progress</span>
              <span style={{ fontWeight:700, color:theme.primary }}>{pct}%</span>
            </div>
            <ProgressBar value={collected} max={totalFees} />
          </div>
          <Table headers={["Student","Class","Category","Expected","Paid","Balance","Progress","Status"]}>
            {MOCK_STUDENTS.map(s => {
              const bal = s.fee - s.paid;
              const fpct = Math.round((s.paid/s.fee)*100);
              return (
                <TR key={s.id}>
                  <TD style={{ fontWeight:600 }}>{s.name}</TD>
                  <TD>{s.class}</TD>
                  <TD><Badge type={s.category==="Regular"?"green":s.category==="Sponsored"?"blue":"yellow"}>{s.category}</Badge></TD>
                  <TD>KES {s.fee.toLocaleString()}</TD>
                  <TD style={{ color:theme.primary, fontWeight:600 }}>KES {s.paid.toLocaleString()}</TD>
                  <TD style={{ color:bal>0?theme.danger:theme.primary, fontWeight:700 }}>KES {bal.toLocaleString()}</TD>
                  <TD style={{ minWidth:120 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <div style={{ flex:1 }}><ProgressBar value={s.paid} max={s.fee} /></div>
                      <span style={{ fontSize:11, fontWeight:600, color:theme.textMuted }}>{fpct}%</span>
                    </div>
                  </TD>
                  <TD><Badge type={bal===0?"green":s.paid>0?"yellow":"red"}>{bal===0?"Paid":s.paid>0?"Partial":"Unpaid"}</Badge></TD>
                </TR>
              );
            })}
          </Table>
        </Card>
      )}

      {/* TRANSACTIONS */}
      {tab === "transactions" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
            <SectionTitle>Transaction Ledger</SectionTitle>
            <Btn size="sm">🖨️ Export</Btn>
          </div>
          <Table headers={["Ref No","Student","Amount","Method","Date","Type"]}>
            {transactions.map(t => (
              <TR key={t.id}>
                <TD style={{ fontFamily:"monospace", fontSize:12, color:theme.primary }}>{t.ref}</TD>
                <TD style={{ fontWeight:500 }}>{t.student}</TD>
                <TD style={{ fontWeight:700 }}>KES {t.amount.toLocaleString()}</TD>
                <TD>{t.method}</TD>
                <TD>{t.date}</TD>
                <TD><Badge type="green">{t.type}</Badge></TD>
              </TR>
            ))}
          </Table>
          <div style={{ marginTop:16, padding:"12px 16px", background:theme.bg, borderRadius:10, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ fontWeight:600, fontSize:13 }}>Total Income</span>
            <span style={{ fontWeight:700, fontSize:18, color:theme.primary, fontFamily:"'Playfair Display',serif" }}>
              KES {transactions.reduce((a,t)=>a+t.amount,0).toLocaleString()}
            </span>
          </div>
        </Card>
      )}

      {/* EXPENSES */}
      {tab === "expenses" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
            <SectionTitle>School Expenses</SectionTitle>
            <Btn size="sm">+ Add Expense</Btn>
          </div>
          <Table headers={["Category","Description","Amount","Date","Paid By","Receipt"]}>
            {[
              ["Utilities",    "Electricity Bill – Nov", "12,000","2024-11-30","Bursar",  "REC001"],
              ["Maintenance",  "Library shelf repair",   "8,500", "2024-11-15","Principal","REC002"],
              ["Supplies",     "Office stationery",      "5,200", "2024-11-10","Admin",    "REC003"],
              ["Meals",        "Staff cafeteria subsidy","18,000","2024-11-30","HR",       "REC004"],
              ["Transport",    "Field trip bus hire",    "25,000","2024-11-08","Bursar",   "REC005"],
            ].map(([cat, desc, amt, date, by, rec]) => (
              <TR key={rec}>
                <TD><Badge type="blue">{cat}</Badge></TD>
                <TD>{desc}</TD>
                <TD style={{ fontWeight:600 }}>KES {amt}</TD>
                <TD>{date}</TD>
                <TD>{by}</TD>
                <TD style={{ fontFamily:"monospace", fontSize:11, color:theme.textMuted }}>{rec}</TD>
              </TR>
            ))}
          </Table>
        </Card>
      )}

      {/* BUDGET */}
      {tab === "budget" && (
        <Card>
          <SectionTitle>Annual Budget – 2024/2025</SectionTitle>
          <Alert type="info">Budget vs Actual spend as of November 2024.</Alert>
          {[
            ["Staff Salaries",          780000, 650000],
            ["Utilities",               150000, 120000],
            ["Library & Materials",      80000,  55000],
            ["Maintenance & Repairs",   100000,  70000],
            ["Events & Co-Curricular",   60000,  40000],
            ["Transport",               120000,  85000],
            ["Meals & Hospitality",      90000,  75000],
          ].map(([item, budget, spent]) => {
            const pct = Math.round((spent/budget)*100);
            return (
              <div key={item} style={{ marginBottom:18 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:6 }}>
                  <span style={{ fontWeight:600 }}>{item}</span>
                  <span style={{ color:theme.textMuted }}>KES {spent.toLocaleString()} <span style={{ color:theme.primaryDark }}>/ {budget.toLocaleString()}</span> — <strong style={{ color:pct>90?theme.danger:theme.primary }}>{pct}%</strong></span>
                </div>
                <ProgressBar value={spent} max={budget} color={pct>90?theme.danger:pct>70?theme.warning:theme.primary} />
              </div>
            );
          })}
        </Card>
      )}
    </PageWrapper>
  );
}
