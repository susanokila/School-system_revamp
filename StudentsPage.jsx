import { useState } from "react";
import { MOCK_STUDENTS, theme } from "../data/mockData";
import { Card, Btn, Input, Select, Modal, PageWrapper, SectionTitle, TabBar, Table, TR, TD, Badge, Alert } from "../components/UI";

const CLASSES = ["Grade 7A","Grade 7B","Grade 8A","Grade 8B","Grade 9A","Grade 9B","Grade 9C"];
const CLUBS   = ["Science Club","Drama Club","Music Club","Sports Club","Debate Club","Athletics"];
const TABS    = [
  { id: "list",       label: "Students List"       },
  { id: "admit",      label: "Admit New Student"    },
  { id: "pending",    label: "Pending Registration" },
  { id: "category",   label: "Student Category"     },
  { id: "clubs",      label: "Student Clubs"        },
  { id: "changeclass",label: "Change Class"         },
  { id: "promote",    label: "Promote Students"     },
  { id: "leaveout",   label: "Student Leave Out"    },
];

export default function StudentsPage() {
  const [tab,      setTab]      = useState("list");
  const [students, setStudents] = useState(MOCK_STUDENTS);
  const [search,   setSearch]   = useState("");
  const [toast,    setToast]    = useState("");
  const [newSt,    setNewSt]    = useState({ name:"", class:"Grade 7A", category:"Regular", club:"Science Club", parent:"", phone:"", gender:"Female" });

  const showToast = msg => { setToast(msg); setTimeout(() => setToast(""), 3000); };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.class.toLowerCase().includes(search.toLowerCase()) ||
    s.regno.toLowerCase().includes(search.toLowerCase())
  );

  const admitStudent = () => {
    if (!newSt.name.trim() || !newSt.parent.trim() || !newSt.phone.trim()) {
      showToast("⚠️ Please fill all required fields.");
      return;
    }
    const idx   = students.length + 1;
    const id    = `S${String(idx).padStart(3,"0")}`;
    const regno = `REG2024${String(idx).padStart(3,"0")}`;
    setStudents([...students, { ...newSt, id, regno, fee:15000, paid:0, status:"Pending", email:`${newSt.name.toLowerCase().replace(" ",".")}@school.com`, admitDate: new Date().toISOString().split("T")[0] }]);
    setNewSt({ name:"", class:"Grade 7A", category:"Regular", club:"Science Club", parent:"", phone:"", gender:"Female" });
    showToast("✅ Student admitted successfully! Pending approval.");
    setTab("pending");
  };

  return (
    <PageWrapper>
      {toast && (
        <div style={{ position:"fixed", top:80, right:28, background: toast.startsWith("✅") ? theme.primary : theme.warning, color:"white", padding:"10px 20px", borderRadius:10, fontSize:13, fontWeight:600, zIndex:999, boxShadow: theme.shadow }}>
          {toast}
        </div>
      )}

      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {/* ── LIST ── */}
      {tab === "list" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16, flexWrap:"wrap", gap:10 }}>
            <SectionTitle>All Students ({filtered.length})</SectionTitle>
            <div style={{ display:"flex", gap:10 }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, class, reg no…" style={{ padding:"8px 14px", border:`1px solid ${theme.border}`, borderRadius:8, fontSize:13, width:240, fontFamily:"'DM Sans',sans-serif" }} />
              <Btn size="sm" onClick={() => setTab("admit")}>+ Admit New</Btn>
            </div>
          </div>
          <Table headers={["Reg No","Name","Class","Gender","Category","Club","Parent","Phone","Status"]}>
            {filtered.map(s => (
              <TR key={s.id}>
                <TD style={{ fontWeight:600, color:theme.primary }}>{s.regno}</TD>
                <TD style={{ fontWeight:500 }}>{s.name}</TD>
                <TD>{s.class}</TD>
                <TD>{s.gender}</TD>
                <TD><Badge type={s.category==="Regular"?"green":s.category==="Sponsored"?"blue":"yellow"}>{s.category}</Badge></TD>
                <TD>{s.club}</TD>
                <TD>{s.parent}</TD>
                <TD><a href={`tel:${s.phone}`} style={{ color:theme.primary, textDecoration:"none" }}>{s.phone}</a></TD>
                <TD><Badge type={s.status==="Active"?"green":"yellow"}>{s.status}</Badge></TD>
              </TR>
            ))}
          </Table>
          {filtered.length === 0 && <div style={{ textAlign:"center", padding:32, color:theme.textMuted }}>No students match your search.</div>}
        </Card>
      )}

      {/* ── ADMIT ── */}
      {tab === "admit" && (
        <Card style={{ maxWidth:640 }}>
          <SectionTitle>Admit New Student</SectionTitle>
          <Alert type="info">Fill in all required fields below. The student will appear in Pending Registration for approval.</Alert>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 20px" }}>
            <Input label="Full Name *"       value={newSt.name}     onChange={v => setNewSt({...newSt, name:v})}     placeholder="e.g. Alice Mwangi" />
            <Select label="Gender"           value={newSt.gender}   onChange={v => setNewSt({...newSt, gender:v})}   options={["Female","Male"]} />
            <Select label="Class"            value={newSt.class}    onChange={v => setNewSt({...newSt, class:v})}    options={CLASSES} />
            <Select label="Student Category" value={newSt.category} onChange={v => setNewSt({...newSt, category:v})} options={["Regular","Sponsored","Bursary"]} />
            <Select label="Club"             value={newSt.club}     onChange={v => setNewSt({...newSt, club:v})}     options={CLUBS} />
            <Input label="Parent / Guardian *" value={newSt.parent} onChange={v => setNewSt({...newSt, parent:v})} placeholder="Guardian full name" />
            <Input label="Phone Number *"    value={newSt.phone}    onChange={v => setNewSt({...newSt, phone:v})}    placeholder="+254 7XX XXX XXX" />
          </div>
          <div style={{ display:"flex", gap:10, marginTop:8 }}>
            <Btn onClick={admitStudent}>Admit Student</Btn>
            <Btn color="ghost" onClick={() => setNewSt({ name:"", class:"Grade 7A", category:"Regular", club:"Science Club", parent:"", phone:"", gender:"Female" })}>Clear</Btn>
          </div>
        </Card>
      )}

      {/* ── PENDING ── */}
      {tab === "pending" && (
        <Card>
          <SectionTitle>Pending Registrations</SectionTitle>
          <Table headers={["Name","Class","Reg No","Admitted On","Action"]}>
            {students.filter(s => s.status === "Pending").map(s => (
              <TR key={s.id}>
                <TD style={{ fontWeight:500 }}>{s.name}</TD>
                <TD>{s.class}</TD>
                <TD>{s.regno}</TD>
                <TD>{s.admitDate}</TD>
                <TD>
                  <div style={{ display:"flex", gap:6 }}>
                    <Btn size="sm" onClick={() => { setStudents(students.map(x => x.id===s.id ? {...x, status:"Active"} : x)); showToast(`✅ ${s.name} approved!`); }}>Approve</Btn>
                    <Btn size="sm" color="danger" onClick={() => { setStudents(students.filter(x => x.id !== s.id)); showToast(`Removed ${s.name}.`); }}>Remove</Btn>
                  </div>
                </TD>
              </TR>
            ))}
          </Table>
          {students.filter(s => s.status === "Pending").length === 0 && (
            <div style={{ textAlign:"center", padding:32, color:theme.textMuted }}>🎉 No pending registrations.</div>
          )}
        </Card>
      )}

      {/* ── CATEGORY ── */}
      {tab === "category" && (
        <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
          {[["Regular",theme.primary],["Sponsored",theme.info],["Bursary",theme.warning]].map(([cat, col]) => (
            <Card key={cat} style={{ flex:1, minWidth:220 }}>
              <div style={{ fontSize:36, fontWeight:700, color:col, fontFamily:"'Playfair Display',serif" }}>{students.filter(s=>s.category===cat).length}</div>
              <div style={{ fontSize:14, color:theme.textMuted, marginBottom:16 }}>{cat} Students</div>
              {students.filter(s=>s.category===cat).map(s => (
                <div key={s.id} style={{ padding:"7px 0", borderBottom:`1px solid ${theme.border}`, fontSize:13, display:"flex", justifyContent:"space-between" }}>
                  <span>{s.name}</span><span style={{ color:theme.textMuted }}>{s.class}</span>
                </div>
              ))}
            </Card>
          ))}
        </div>
      )}

      {/* ── CLUBS ── */}
      {tab === "clubs" && (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16 }}>
          {CLUBS.map(club => {
            const members = students.filter(s => s.club === club);
            return (
              <Card key={club}>
                <div style={{ fontWeight:700, color:theme.primaryDark, fontSize:15, marginBottom:4 }}>{club}</div>
                <div style={{ fontSize:12, color:theme.textMuted, marginBottom:12 }}>{members.length} members</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                  {members.map(s => (
                    <span key={s.id} style={{ padding:"3px 10px", background:theme.primaryDark+"14", borderRadius:20, fontSize:12, color:theme.primaryDark }}>{s.name}</span>
                  ))}
                  {members.length === 0 && <span style={{ color:theme.textMuted, fontSize:12 }}>No members yet.</span>}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* ── CHANGE CLASS ── */}
      {tab === "changeclass" && (
        <Card>
          <SectionTitle>Change Student Class</SectionTitle>
          <Table headers={["Student","Current Class","Move To","Save"]}>
            {students.map(s => (
              <TR key={s.id}>
                <TD style={{ fontWeight:500 }}>{s.name}</TD>
                <TD>{s.class}</TD>
                <TD>
                  <select value={s.class} onChange={e => setStudents(students.map(x => x.id===s.id ? {...x, class:e.target.value} : x))}
                    style={{ padding:"5px 10px", border:`1px solid ${theme.border}`, borderRadius:6, fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>
                    {CLASSES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </TD>
                <TD><Btn size="sm" onClick={() => showToast(`✅ ${s.name} moved to ${s.class}`)}>Save</Btn></TD>
              </TR>
            ))}
          </Table>
        </Card>
      )}

      {/* ── PROMOTE ── */}
      {tab === "promote" && (
        <Card>
          <SectionTitle>Bulk Promote Students</SectionTitle>
          <Alert type="warning">Promotion will move ALL students in the selected class to the next grade. This cannot be undone.</Alert>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:14 }}>
            {[["Grade 7A","Grade 8A"],["Grade 7B","Grade 8B"],["Grade 8A","Grade 9A"],["Grade 8B","Grade 9B"],["Grade 8C","Grade 9C"]].map(([from, to]) => {
              const count = students.filter(s => s.class === from).length;
              return (
                <div key={from} style={{ padding:18, background:theme.bg, borderRadius:12, border:`1px solid ${theme.border}` }}>
                  <div style={{ fontWeight:700, fontSize:15, color:theme.primaryDark, marginBottom:4 }}>{from} → {to}</div>
                  <div style={{ fontSize:12, color:theme.textMuted, marginBottom:14 }}>{count} student{count !== 1 ? "s" : ""}</div>
                  <Btn size="sm" color={count > 0 ? "primary" : "ghost"} onClick={() => { setStudents(students.map(s => s.class===from ? {...s,class:to} : s)); showToast(`✅ ${count} students promoted to ${to}`); }}>
                    Promote All
                  </Btn>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* ── LEAVE OUT ── */}
      {tab === "leaveout" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
            <SectionTitle>Student Leave Out</SectionTitle>
            <Btn size="sm">+ New Leave Request</Btn>
          </div>
          <Alert type="info">Use this section to manage temporary or permanent student departures. Transfer letters and leaving certificates are generated in the Reports section.</Alert>
          <Table headers={["Student","Class","Type","Reason","Date","Action"]}>
            {students.filter(s => s.status === "Leave").map(s => (
              <TR key={s.id}><TD>{s.name}</TD><TD>{s.class}</TD><TD>—</TD><TD>—</TD><TD>—</TD><TD><Btn size="sm" color="ghost">View</Btn></TD></TR>
            ))}
          </Table>
          <div style={{ textAlign:"center", padding:32, color:theme.textMuted }}>No active leave requests.</div>
        </Card>
      )}
    </PageWrapper>
  );
}
