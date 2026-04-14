import { useState } from "react";
import { MOCK_STAFF, theme } from "../data/mockData";
import { Card, Btn, StatCard, PageWrapper, SectionTitle, TabBar, Table, TR, TD, Badge, Alert } from "../components/UI";

const TABS = [
  { id:"list",     label:"Staff Directory" },
  { id:"payroll",  label:"Payroll"         },
  { id:"leave",    label:"Leave Mgmt"      },
  { id:"appraisal",label:"Appraisals"      },
];

export default function HRPage() {
  const [tab]   = useState("list");
  const [activeTab, setActiveTab] = useState("list");
  const [staff] = useState(MOCK_STAFF);

  const totalPayroll = staff.reduce((a,s) => a+s.salary, 0);

  return (
    <PageWrapper>
      <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:28 }}>
        <StatCard icon="👥" label="Total Staff"    value={staff.length}                              color={theme.primary} />
        <StatCard icon="✅" label="Active Staff"   value={staff.filter(s=>s.status==="Active").length} color={theme.accent}   />
        <StatCard icon="💰" label="Monthly Payroll" value={`KES ${totalPayroll.toLocaleString()}`}  color={theme.warning}  />
        <StatCard icon="📋" label="Departments"    value={4}                                         color={theme.info}     />
      </div>

      <TabBar tabs={TABS} active={activeTab} onChange={setActiveTab} />

      {/* STAFF LIST */}
      {activeTab === "list" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <SectionTitle>Staff Directory</SectionTitle>
            <Btn size="sm">+ Add Staff Member</Btn>
          </div>
          <Table headers={["Staff ID","Name","Role","Subject","Phone","Email","Salary","Status","Action"]}>
            {staff.map(s => (
              <TR key={s.id}>
                <TD style={{ fontWeight:600, color:theme.primary }}>{s.id}</TD>
                <TD style={{ fontWeight:600 }}>{s.name}</TD>
                <TD>{s.role}</TD>
                <TD>{s.subject}</TD>
                <TD><a href={`tel:${s.phone}`} style={{ color:theme.primary, textDecoration:"none" }}>{s.phone}</a></TD>
                <TD>{s.email}</TD>
                <TD>KES {s.salary.toLocaleString()}</TD>
                <TD><Badge type="green">{s.status}</Badge></TD>
                <TD>
                  <div style={{ display:"flex", gap:6 }}>
                    <Btn size="sm" color="ghost">Edit</Btn>
                    <Btn size="sm" color="danger">Remove</Btn>
                  </div>
                </TD>
              </TR>
            ))}
          </Table>
        </Card>
      )}

      {/* PAYROLL */}
      {activeTab === "payroll" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <SectionTitle>Monthly Payroll – December 2024</SectionTitle>
            <Btn size="sm">🖨️ Print Payroll</Btn>
          </div>
          <Table headers={["ID","Name","Role","Gross","NHIF","NSSF","PAYE","Net Pay","Action"]}>
            {staff.map(s => {
              const nhif = 1700; const nssf = 200;
              const paye = Math.round(s.salary * 0.1);
              const net  = s.salary - nhif - nssf - paye;
              return (
                <TR key={s.id}>
                  <TD>{s.id}</TD>
                  <TD style={{ fontWeight:600 }}>{s.name}</TD>
                  <TD>{s.role}</TD>
                  <TD>KES {s.salary.toLocaleString()}</TD>
                  <TD>KES {nhif.toLocaleString()}</TD>
                  <TD>KES {nssf.toLocaleString()}</TD>
                  <TD>KES {paye.toLocaleString()}</TD>
                  <TD style={{ fontWeight:700, color:theme.primary }}>KES {net.toLocaleString()}</TD>
                  <TD><Btn size="sm" color="ghost">Slip</Btn></TD>
                </TR>
              );
            })}
          </Table>
          <div style={{ marginTop:16, padding:"14px 16px", background:theme.primaryDark, borderRadius:10, color:"white", display:"flex", justifyContent:"space-between" }}>
            <span style={{ fontWeight:600 }}>Total Net Payroll</span>
            <span style={{ fontWeight:700, fontSize:18, fontFamily:"'Playfair Display',serif" }}>
              KES {staff.reduce((a,s) => { const net = s.salary - 1700 - 200 - Math.round(s.salary*0.1); return a+net; },0).toLocaleString()}
            </span>
          </div>
        </Card>
      )}

      {/* LEAVE */}
      {activeTab === "leave" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
            <SectionTitle>Leave Management</SectionTitle>
            <Btn size="sm">+ Request Leave</Btn>
          </div>
          <Table headers={["Staff","Type","From","To","Days","Status","Action"]}>
            {[
              ["Mr. James Oloo",    "Annual Leave", "2024-12-23","2025-01-03",7, "Approved"],
              ["Mrs. Fatuma Hassan","Sick Leave",   "2024-11-10","2024-11-12",3, "Approved"],
              ["Mr. Kevin Ndung'u", "Annual Leave", "2024-12-27","2025-01-02",5, "Pending" ],
            ].map(([name, type, from, to, days, status]) => (
              <TR key={name}>
                <TD style={{ fontWeight:600 }}>{name}</TD>
                <TD>{type}</TD>
                <TD>{from}</TD>
                <TD>{to}</TD>
                <TD style={{ fontWeight:600 }}>{days}</TD>
                <TD><Badge type={status==="Approved"?"green":"yellow"}>{status}</Badge></TD>
                <TD>
                  {status === "Pending" && (
                    <div style={{ display:"flex", gap:6 }}>
                      <Btn size="sm">Approve</Btn>
                      <Btn size="sm" color="danger">Deny</Btn>
                    </div>
                  )}
                </TD>
              </TR>
            ))}
          </Table>
        </Card>
      )}

      {/* APPRAISAL */}
      {activeTab === "appraisal" && (
        <Card>
          <SectionTitle>Staff Appraisals – Term 3, 2024</SectionTitle>
          <Alert type="info">Appraisals are conducted each term. Scores are based on lesson delivery, punctuality, student results, and professional conduct.</Alert>
          <Table headers={["Staff","Role","Lesson Delivery","Punctuality","Results","Conduct","Overall","Rating"]}>
            {[
              ["Mr. James Oloo",    "Mathematics", 90, 95, 88, 92],
              ["Mrs. Fatuma Hassan","Science",      85, 90, 92, 88],
              ["Mr. Kevin Ndung'u", "English",      88, 85, 80, 90],
              ["Ms. Sarah Akinyi",  "Principal",    95, 98, 94, 97],
            ].map(([name, role, d, p, r, c]) => {
              const overall = Math.round((d+p+r+c)/4);
              const [grade] = overall>=90?["Excellent","green"]:overall>=80?["Good","blue"]:["Average","yellow"];
              return (
                <TR key={name}>
                  <TD style={{ fontWeight:600 }}>{name}</TD>
                  <TD>{role}</TD>
                  <TD>{d}%</TD>
                  <TD>{p}%</TD>
                  <TD>{r}%</TD>
                  <TD>{c}%</TD>
                  <TD style={{ fontWeight:700, color:theme.primary }}>{overall}%</TD>
                  <TD><Badge type={overall>=90?"green":overall>=80?"blue":"yellow"}>{grade}</Badge></TD>
                </TR>
              );
            })}
          </Table>
        </Card>
      )}
    </PageWrapper>
  );
}
