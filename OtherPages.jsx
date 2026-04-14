// ─── LibraryPage ───────────────────────────────────────────────────────────────
import { useState } from "react";
import { MOCK_BOOKS, MOCK_STUDENTS, theme } from "../data/mockData";
import { Card, Btn, StatCard, PageWrapper, SectionTitle, TabBar, Table, TR, TD, Badge, Alert, Select } from "../components/UI";

const LIB_TABS = [
  { id:"catalog", label:"Book Catalog" },
  { id:"borrow",  label:"Issue Book"   },
  { id:"returns", label:"Returns"      },
];

export function LibraryPage() {
  const [tab,    setTab]    = useState("catalog");
  const [books]             = useState(MOCK_BOOKS);
  const [search, setSearch] = useState("");
  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageWrapper>
      <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:28 }}>
        <StatCard icon="📚" label="Total Books"    value={books.reduce((a,b)=>a+b.copies,0)}    color={theme.primary} />
        <StatCard icon="✅" label="Available"      value={books.reduce((a,b)=>a+b.available,0)} color={theme.accent}  />
        <StatCard icon="📤" label="Borrowed"       value={books.reduce((a,b)=>a+(b.copies-b.available),0)} color={theme.warning} />
        <StatCard icon="🔢" label="Unique Titles"  value={books.length}                         color={theme.info}    />
      </div>
      <TabBar tabs={LIB_TABS} active={tab} onChange={setTab} />

      {tab === "catalog" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
            <SectionTitle>Library Catalog ({filtered.length} titles)</SectionTitle>
            <div style={{ display:"flex", gap:10 }}>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search title or author…" style={{ padding:"7px 12px", border:`1px solid ${theme.border}`, borderRadius:8, fontSize:13, width:220, fontFamily:"'DM Sans',sans-serif" }} />
              <Btn size="sm">+ Add Book</Btn>
            </div>
          </div>
          <Table headers={["ID","Title","Author","For Class","Category","Copies","Available","Status"]}>
            {filtered.map(b => (
              <TR key={b.id}>
                <TD style={{ fontWeight:600, color:theme.primary }}>{b.id}</TD>
                <TD style={{ fontWeight:500 }}>{b.title}</TD>
                <TD>{b.author}</TD>
                <TD>{b.class}</TD>
                <TD><Badge type="blue">{b.category}</Badge></TD>
                <TD>{b.copies}</TD>
                <TD style={{ fontWeight:700, color:b.available>0?theme.primary:theme.danger }}>{b.available}</TD>
                <TD><Badge type={b.available>0?"green":"red"}>{b.available>0?"Available":"Out of Stock"}</Badge></TD>
              </TR>
            ))}
          </Table>
        </Card>
      )}

      {tab === "borrow" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
          <Card>
            <SectionTitle>Issue a Book</SectionTitle>
            <Select label="Student" value="" onChange={() => {}} options={MOCK_STUDENTS.map(s => s.name)} />
            <Select label="Book"    value="" onChange={() => {}} options={books.map(b => b.title)}          />
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <div><label style={{ fontSize:12, fontWeight:600, color:theme.textMuted, display:"block", marginBottom:4 }}>Issue Date</label>
                <input type="date" defaultValue={new Date().toISOString().split("T")[0]} style={{ width:"100%", padding:"9px 12px", border:`1px solid ${theme.border}`, borderRadius:8, fontSize:13, fontFamily:"'DM Sans',sans-serif" }} /></div>
              <div><label style={{ fontSize:12, fontWeight:600, color:theme.textMuted, display:"block", marginBottom:4 }}>Due Date</label>
                <input type="date" style={{ width:"100%", padding:"9px 12px", border:`1px solid ${theme.border}`, borderRadius:8, fontSize:13, fontFamily:"'DM Sans',sans-serif" }} /></div>
            </div>
            <Btn style={{ marginTop:12 }}>Issue Book</Btn>
          </Card>
          <Card>
            <SectionTitle>Currently Borrowed</SectionTitle>
            <Table headers={["Student","Book","Due","Status"]}>
              {[["Brian Otieno","The River Between","2024-11-15","Overdue"],["Eva Wanjiku","A History of East Africa","2024-11-24","On Time"]].map(([s,b,d,st]) => (
                <TR key={s}><TD>{s}</TD><TD>{b}</TD><TD>{d}</TD><TD><Badge type={st==="Overdue"?"red":"green"}>{st}</Badge></TD></TR>
              ))}
            </Table>
          </Card>
        </div>
      )}

      {tab === "returns" && (
        <Card>
          <SectionTitle>Book Returns</SectionTitle>
          <Alert type="warning">Overdue books accrue a fine of KES 10 per day.</Alert>
          <Table headers={["Student","Book","Due Date","Days Late","Fine","Action"]}>
            <TR>
              <TD style={{ fontWeight:500 }}>Brian Otieno</TD>
              <TD>The River Between</TD>
              <TD>2024-11-15</TD>
              <TD style={{ color:theme.danger, fontWeight:700 }}>14</TD>
              <TD style={{ color:theme.danger, fontWeight:700 }}>KES 140</TD>
              <TD><Btn size="sm">Return & Pay Fine</Btn></TD>
            </TR>
          </Table>
        </Card>
      )}
    </PageWrapper>
  );
}

// ─── StudyMaterialsPage ────────────────────────────────────────────────────────
import { MOCK_MATERIALS } from "../data/mockData";

const TYPE_ICON = { PDF:"📄", Image:"🖼️", Doc:"📝", Video:"🎥", Slides:"📊" };

export function StudyMaterialsPage() {
  const [selectedGrade, setGrade] = useState("All");
  const grades = ["All", "Grade 7A", "Grade 8B", "Grade 9C"];
  const filtered = selectedGrade === "All" ? MOCK_MATERIALS : MOCK_MATERIALS.filter(m => m.grade === selectedGrade);

  return (
    <PageWrapper>
      <Card style={{ marginBottom:20 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
          <span style={{ fontSize:13, fontWeight:600, color:theme.textMuted }}>Filter by Grade:</span>
          {grades.map(g => (
            <button key={g} onClick={() => setGrade(g)} style={{
              padding:"6px 14px", borderRadius:8, border: selectedGrade===g?"none":`1px solid ${theme.border}`,
              background: selectedGrade===g ? theme.primary : "white",
              color: selectedGrade===g ? "white" : theme.text,
              fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"'DM Sans',sans-serif",
            }}>{g}</button>
          ))}
          <Btn size="sm" style={{ marginLeft:"auto" }}>+ Upload Material</Btn>
        </div>
      </Card>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16 }}>
        {filtered.map(m => (
          <Card key={m.id} style={{ padding:20, transition:"transform 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 8px 28px rgba(15,61,32,0.18)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=theme.shadow; }}>
            <div style={{ fontSize:36, marginBottom:10 }}>{TYPE_ICON[m.type] || "📄"}</div>
            <Badge type="blue" style={{ marginBottom:8 }}>{m.type}</Badge>
            <div style={{ fontWeight:700, marginBottom:4, color:theme.primaryDark, fontSize:15, marginTop:8 }}>{m.title}</div>
            <div style={{ fontSize:12, color:theme.textMuted, marginBottom:4 }}>{m.subject} • {m.grade}</div>
            <div style={{ fontSize:11, color:theme.textMuted, marginBottom:16 }}>By {m.uploadedBy} — {m.date}</div>
            <div style={{ display:"flex", gap:8 }}>
              <Btn size="sm">⬇ Download</Btn>
              <Btn size="sm" color="ghost">👁 Preview</Btn>
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <div style={{ gridColumn:"1/-1", textAlign:"center", padding:48, color:theme.textMuted }}>No materials for this grade yet.</div>
        )}
      </div>
    </PageWrapper>
  );
}

// ─── SMSPage ───────────────────────────────────────────────────────────────────
import { MOCK_SMS } from "../data/mockData";

export function SMSPage() {
  const [messages, setMessages] = useState(MOCK_SMS);
  const [msg, setMsg]           = useState("");
  const [to,  setTo]            = useState("All Parents");
  const [sent, setSent]         = useState(false);

  const sendSMS = () => {
    if (!msg.trim()) return;
    setMessages([{ id:`SM${messages.length+1}`, to, message:msg, date:new Date().toISOString().split("T")[0], status:"Sent" }, ...messages]);
    setMsg(""); setSent(true); setTimeout(() => setSent(false), 3000);
  };

  return (
    <PageWrapper>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <div>
          <Card style={{ marginBottom:20 }}>
            <SectionTitle>Compose SMS</SectionTitle>
            <Select label="Send To" value={to} onChange={setTo}
              options={["All Parents","Grade 7A Parents","Grade 7B Parents","Grade 8B Parents","Grade 9C Parents","All Staff","All Students"]} />
            <div style={{ marginBottom:14 }}>
              <label style={{ display:"block", fontSize:12, fontWeight:600, color:theme.textMuted, marginBottom:4 }}>Message</label>
              <textarea value={msg} onChange={e => setMsg(e.target.value)} rows={5}
                style={{ width:"100%", padding:"9px 12px", border:`1px solid ${theme.border}`, borderRadius:8, fontSize:13, resize:"vertical", fontFamily:"'DM Sans',sans-serif" }}
                placeholder="Type your message here…" />
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ fontSize:11, color: msg.length>160?theme.danger:theme.textMuted }}>{msg.length}/160 characters</span>
              <Btn onClick={sendSMS} color={sent?"ghost":"primary"}>{sent?"✅ Sent!":"Send SMS"}</Btn>
            </div>
          </Card>
          <Card>
            <SectionTitle>Message History ({messages.length})</SectionTitle>
            {messages.map(m => (
              <div key={m.id} style={{ padding:"12px 0", borderBottom:`1px solid ${theme.border}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                  <span style={{ fontWeight:600, fontSize:13 }}>To: {m.to}</span>
                  <span style={{ fontSize:11, color:theme.textMuted }}>{m.date}</span>
                </div>
                <div style={{ fontSize:13, color:theme.text, marginBottom:6 }}>{m.message}</div>
                <Badge type="green">{m.status}</Badge>
              </div>
            ))}
          </Card>
        </div>

        <Card>
          <SectionTitle>Parent Contact Directory</SectionTitle>
          <input placeholder="Search parent or student…" style={{ width:"100%", padding:"8px 12px", border:`1px solid ${theme.border}`, borderRadius:8, fontSize:13, marginBottom:16, fontFamily:"'DM Sans',sans-serif" }} />
          <Table headers={["Student","Parent / Guardian","Phone","Class"]}>
            {MOCK_STUDENTS.map(s => (
              <TR key={s.id}>
                <TD style={{ fontWeight:500 }}>{s.name}</TD>
                <TD>{s.parent}</TD>
                <TD><a href={`tel:${s.phone}`} style={{ color:theme.primary, textDecoration:"none" }}>{s.phone}</a></TD>
                <TD>{s.class}</TD>
              </TR>
            ))}
          </Table>
        </Card>
      </div>
    </PageWrapper>
  );
}

// ─── ExtraCurricularPage ───────────────────────────────────────────────────────
import { MOCK_ACTIVITIES } from "../data/mockData";

export function ExtraCurricularPage() {
  return (
    <PageWrapper>
      <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:28 }}>
        <StatCard icon="🏆" label="Total Activities" value={MOCK_ACTIVITIES.length}                               color={theme.primary} />
        <StatCard icon="⏳" label="Upcoming"          value={MOCK_ACTIVITIES.filter(a=>a.status==="Upcoming").length} color={theme.warning} />
        <StatCard icon="✅" label="Completed"         value={MOCK_ACTIVITIES.filter(a=>a.status==="Completed").length} color={theme.accent} />
        <StatCard icon="👥" label="Participants"      value={MOCK_ACTIVITIES.reduce((a,x)=>a+x.participants,0)}    color={theme.info}    />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:16, marginBottom:24 }}>
        {MOCK_ACTIVITIES.map(a => (
          <Card key={a.id} style={{ transition:"transform 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.transform="translateY(-3px)"}
            onMouseLeave={e => e.currentTarget.style.transform=""}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
              <Badge type={a.category==="Sports"?"green":a.category==="Academic"?"blue":"yellow"}>{a.category}</Badge>
              <Badge type={a.status==="Upcoming"?"yellow":"green"}>{a.status}</Badge>
            </div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontWeight:600, fontSize:16, color:theme.primaryDark, marginBottom:8 }}>{a.name}</div>
            <div style={{ fontSize:12, color:theme.textMuted, marginBottom:4 }}>📅 {a.date}</div>
            <div style={{ fontSize:12, color:theme.textMuted, marginBottom:16 }}>👥 {a.participants} participants</div>
            <Btn size="sm" color="ghost">View Details</Btn>
          </Card>
        ))}
        <Card style={{ border:`2px dashed ${theme.border}`, display:"flex", alignItems:"center", justifyContent:"center", minHeight:180, cursor:"pointer" }}>
          <div style={{ textAlign:"center", color:theme.textMuted }}>
            <div style={{ fontSize:32, marginBottom:8 }}>＋</div>
            <div style={{ fontSize:13 }}>Add New Activity</div>
          </div>
        </Card>
      </div>

      <Card>
        <SectionTitle>Clubs & Teams</SectionTitle>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:12 }}>
          {[["⚽","Football Team",22,"Competing"],["🏐","Volleyball Team",18,"Competing"],["🎭","Drama Club",15,"Active"],["🎵","School Choir",30,"Active"],["🔬","Science Club",20,"Active"],["💬","Debate Club",12,"Active"],["🎨","Art Club",10,"Active"],["🏃","Athletics",25,"Competing"]].map(([icon, name, count, status]) => (
            <div key={name} style={{ padding:14, background:theme.bg, borderRadius:12, border:`1px solid ${theme.border}` }}>
              <div style={{ fontSize:24, marginBottom:6 }}>{icon}</div>
              <div style={{ fontWeight:700, fontSize:13, color:theme.primaryDark, marginBottom:2 }}>{name}</div>
              <div style={{ fontSize:12, color:theme.textMuted }}>{count} members • {status}</div>
            </div>
          ))}
        </div>
      </Card>
    </PageWrapper>
  );
}

// ─── ReportsPage ──────────────────────────────────────────────────────────────
export function ReportsPage() {
  const [selected, setSelected] = useState(null);

  const reports = [
    { id:"class_list",    icon:"📋", title:"Class List",         desc:"Full list of students per class"     },
    { id:"score_sheet",   icon:"📊", title:"Score Sheet",        desc:"Academic score sheet per class"      },
    { id:"exam_analysis", icon:"📈", title:"Exam Analysis",      desc:"Detailed exam performance analysis"  },
    { id:"report_cards",  icon:"🗒️", title:"Report Cards",       desc:"Individual student report cards"     },
    { id:"merit_list",    icon:"🏆", title:"Merit List",         desc:"Students ranked by performance"      },
    { id:"attendance_rpt",icon:"✅", title:"Attendance Report",  desc:"Monthly/Term attendance summary"     },
    { id:"transcripts",   icon:"📜", title:"Transcripts",        desc:"Official academic transcripts"       },
    { id:"student_id",    icon:"🪪", title:"Student ID Cards",   desc:"Print student identification cards"  },
    { id:"staff_id",      icon:"🏷️", title:"Staff ID Cards",     desc:"Print staff identification cards"   },
    { id:"leaving_cert",  icon:"📃", title:"Leaving Certificates",desc:"School leaving certificates"       },
  ];

  return (
    <PageWrapper>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:14, marginBottom:28 }}>
        {reports.map(r => (
          <Card key={r.id}
            onClick={() => setSelected(r.id === selected ? null : r.id)}
            style={{ cursor:"pointer", border: selected===r.id ? `2px solid ${theme.primary}` : `1px solid ${theme.border}`, transition:"all 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.boxShadow="0 6px 20px rgba(15,61,32,0.14)"}
            onMouseLeave={e => e.currentTarget.style.boxShadow=theme.shadow}>
            <div style={{ fontSize:34, marginBottom:10 }}>{r.icon}</div>
            <div style={{ fontWeight:700, color:theme.primaryDark, marginBottom:4, fontSize:14 }}>{r.title}</div>
            <div style={{ fontSize:11, color:theme.textMuted, marginBottom:14 }}>{r.desc}</div>
            <Btn size="sm" onClick={e => { e.stopPropagation(); window.print?.(); }}>🖨️ Print</Btn>
          </Card>
        ))}
      </div>

      {selected === "class_list" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
            <SectionTitle>Class List – Grade 7A</SectionTitle>
            <Btn size="sm">🖨️ Print</Btn>
          </div>
          <Table headers={["#","Reg No","Name","Gender","Parent","Phone","Status"]}>
            {MOCK_STUDENTS.filter(s => s.class==="Grade 7A").map((s,i) => (
              <TR key={s.id}>
                <TD>{i+1}</TD>
                <TD style={{ fontWeight:600, color:theme.primary }}>{s.regno}</TD>
                <TD style={{ fontWeight:500 }}>{s.name}</TD>
                <TD>{s.gender}</TD>
                <TD>{s.parent}</TD>
                <TD>{s.phone}</TD>
                <TD><Badge type={s.status==="Active"?"green":"yellow"}>{s.status}</Badge></TD>
              </TR>
            ))}
          </Table>
        </Card>
      )}

      {selected === "merit_list" && (
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
            <SectionTitle>Merit List – All Classes</SectionTitle>
            <Btn size="sm">🖨️ Print</Btn>
          </div>
          <Table headers={["Position","Student","Class","Score","Grade"]}>
            {[...MOCK_STUDENTS].map((s,i) => {
              const score = 95 - i*5;
              const grade = score>=90?"A+":score>=80?"A":score>=70?"B":"C";
              const type  = score>=80?"green":score>=60?"blue":"yellow";
              return (
                <TR key={s.id}>
                  <TD style={{ fontWeight:700, color: i===0?theme.accent:theme.text }}>{i===0?"🥇 1":i===1?"🥈 2":i===2?"🥉 3":i+1}</TD>
                  <TD style={{ fontWeight:600 }}>{s.name}</TD>
                  <TD>{s.class}</TD>
                  <TD style={{ fontWeight:700 }}>{score}</TD>
                  <TD><Badge type={type}>{grade}</Badge></TD>
                </TR>
              );
            })}
          </Table>
        </Card>
      )}

      {selected === "student_id" && (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
            <SectionTitle>Student ID Cards Preview</SectionTitle>
            <Btn size="sm">🖨️ Print All IDs</Btn>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:14 }}>
            {MOCK_STUDENTS.map(s => (
              <div key={s.id} style={{ background:`linear-gradient(135deg, ${theme.primaryDark}, ${theme.primary})`, borderRadius:16, padding:20, color:"white", boxShadow:theme.shadow }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:13, fontWeight:700, color:theme.accent }}>GreenLeaf School</div>
                  <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)", textAlign:"right" }}>STUDENT ID</div>
                </div>
                <div style={{ width:48, height:48, borderRadius:"50%", background:theme.accent, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, marginBottom:10 }}>
                  {s.name.charAt(0)}
                </div>
                <div style={{ fontWeight:700, fontSize:15, marginBottom:2 }}>{s.name}</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)", marginBottom:4 }}>{s.class} • {s.gender}</div>
                <div style={{ fontSize:12, fontFamily:"monospace", color:theme.accent, fontWeight:700 }}>{s.regno}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.5)", marginTop:10 }}>Valid: 2024–2025 Academic Year</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </PageWrapper>
  );
}

// ─── LoginDetailsPage ─────────────────────────────────────────────────────────
export function LoginDetailsPage() {
  const [showPasswords, setShowPasswords] = useState(false);

  const credentials = [
    { name:"Sarah Akinyi",   role:"Principal", email:"sarah@greenleaf.ac.ke",  username:"principal",    password:"admin123"   },
    { name:"James Oloo",     role:"Teacher",   email:"james@greenleaf.ac.ke",  username:"james.oloo",   password:"teacher001" },
    { name:"Fatuma Hassan",  role:"Teacher",   email:"fatuma@greenleaf.ac.ke", username:"fatuma.hassan",password:"teacher002" },
    { name:"Kevin Ndung'u",  role:"Teacher",   email:"kevin@greenleaf.ac.ke",  username:"kevin.ndungu", password:"teacher003" },
  ];

  return (
    <PageWrapper>
      <Card>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16, alignItems:"center" }}>
          <SectionTitle>System Login Details</SectionTitle>
          <div style={{ display:"flex", gap:10 }}>
            <Btn size="sm" color="ghost" onClick={() => setShowPasswords(!showPasswords)}>
              {showPasswords ? "🔒 Hide Passwords" : "👁 Show Passwords"}
            </Btn>
            <Btn size="sm">🖨️ Print All Slips</Btn>
          </div>
        </div>
        <Alert type="warning">⚠️ These credentials are CONFIDENTIAL. Print and distribute securely. All users must change their password after first login.</Alert>
        <Table headers={["Name","Role","Email / Username","Default Password","Action"]}>
          {credentials.map((c, i) => (
            <TR key={i}>
              <TD style={{ fontWeight:700 }}>{c.name}</TD>
              <TD><Badge type={c.role==="Principal"?"green":"blue"}>{c.role}</Badge></TD>
              <TD>
                <div style={{ fontSize:13 }}>{c.email}</div>
                <div style={{ fontSize:11, color:theme.textMuted, fontFamily:"monospace" }}>@{c.username}</div>
              </TD>
              <TD style={{ fontFamily:"monospace", color:theme.primary, fontWeight:600, letterSpacing:1 }}>
                {showPasswords ? c.password : "•".repeat(c.password.length)}
              </TD>
              <TD><Btn size="sm" color="ghost">🖨️ Print Slip</Btn></TD>
            </TR>
          ))}
        </Table>

        <div style={{ marginTop:24 }}>
          <SectionTitle>Student Login Slips</SectionTitle>
          <Alert type="info">Student accounts are auto-generated based on their registration number. Default password is their registration number.</Alert>
          <Table headers={["Student","Reg No","Username","Default Password","Status"]}>
            {MOCK_STUDENTS.map(s => (
              <TR key={s.id}>
                <TD style={{ fontWeight:600 }}>{s.name}</TD>
                <TD style={{ fontFamily:"monospace", color:theme.primary }}>{s.regno}</TD>
                <TD style={{ fontFamily:"monospace", fontSize:12 }}>{s.regno.toLowerCase()}</TD>
                <TD style={{ fontFamily:"monospace", color:theme.textMuted }}>{showPasswords ? s.regno : "•".repeat(s.regno.length)}</TD>
                <TD><Badge type="green">Active</Badge></TD>
              </TR>
            ))}
          </Table>
        </div>
      </Card>
    </PageWrapper>
  );
}
