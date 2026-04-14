import { useState } from "react";
import { MOCK_STUDENTS, theme } from "../data/mockData";
import { Card, Btn, StatCard, PageWrapper, SectionTitle, TabBar, Table, TR, TD, Badge } from "../components/UI";

const CLASSES = ["Grade 7A","Grade 7B","Grade 8A","Grade 8B","Grade 9A","Grade 9C"];
const TABS    = [{ id:"mark", label:"Mark Attendance" }, { id:"history", label:"Attendance History" }, { id:"summary", label:"Summary" }];

export default function AttendancePage() {
  const [tab,        setTab]       = useState("mark");
  const [selClass,   setSelClass]  = useState("Grade 7A");
  const [date,       setDate]      = useState(new Date().toISOString().split("T")[0]);
  const [attendance, setAttendance]= useState({});
  const [saved,      setSaved]     = useState(false);

  const classStudents = MOCK_STUDENTS.filter(s => s.class === selClass);
  const toggle = (id, val) => { setAttendance({ ...attendance, [id]: val }); setSaved(false); };
  const markAll = val => { const all = {}; classStudents.forEach(s => all[s.id] = val); setAttendance(all); setSaved(false); };
  const save = () => setSaved(true);

  const present = Object.values(attendance).filter(v => v === "P").length;
  const absent  = Object.values(attendance).filter(v => v === "A").length;
  const late    = Object.values(attendance).filter(v => v === "L").length;
  const marked  = present + absent + late;

  return (
    <PageWrapper>
      <TabBar tabs={TABS} active={tab} onChange={setTab} />

      {/* MARK ATTENDANCE */}
      {tab === "mark" && (
        <>
          {/* Controls */}
          <Card style={{ marginBottom:20 }}>
            <div style={{ display:"flex", gap:16, alignItems:"flex-end", flexWrap:"wrap" }}>
              <div>
                <label style={{ display:"block", fontSize:12, fontWeight:600, color:theme.textMuted, marginBottom:4 }}>Class</label>
                <select value={selClass} onChange={e => { setSelClass(e.target.value); setAttendance({}); setSaved(false); }}
                  style={{ padding:"9px 14px", border:`1px solid ${theme.border}`, borderRadius:8, fontSize:13, fontFamily:"'DM Sans',sans-serif", background:"white" }}>
                  {CLASSES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display:"block", fontSize:12, fontWeight:600, color:theme.textMuted, marginBottom:4 }}>Date</label>
                <input type="date" value={date} onChange={e => { setDate(e.target.value); setAttendance({}); setSaved(false); }}
                  style={{ padding:"9px 14px", border:`1px solid ${theme.border}`, borderRadius:8, fontSize:13, fontFamily:"'DM Sans',sans-serif" }} />
              </div>
              <div style={{ display:"flex", gap:8, marginLeft:"auto", flexWrap:"wrap" }}>
                <Btn size="sm" color="accent" onClick={() => markAll("P")}>✅ All Present</Btn>
                <Btn size="sm" color="danger" onClick={() => markAll("A")}>❌ All Absent</Btn>
                <Btn onClick={save} color={saved?"ghost":"primary"}>{saved ? "✅ Saved!" : "Save Attendance"}</Btn>
              </div>
            </div>
          </Card>

          {/* Counters */}
          <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:20 }}>
            <StatCard icon="✅" label="Present" value={present}               color={theme.primary} />
            <StatCard icon="❌" label="Absent"  value={absent}                color={theme.danger}  />
            <StatCard icon="⏰" label="Late"    value={late}                  color={theme.warning} />
            <StatCard icon="📋" label="Marked"  value={`${marked}/${classStudents.length}`} color={theme.info} />
          </div>

          {/* Table */}
          <Card>
            <SectionTitle>Attendance Register – {selClass} – {date}</SectionTitle>
            <Table headers={["#","Reg No","Student Name","Present (P)","Absent (A)","Late (L)","Status"]}>
              {classStudents.map((s, i) => (
                <TR key={s.id}>
                  <TD>{i + 1}</TD>
                  <TD style={{ fontWeight:600, color:theme.primary }}>{s.regno}</TD>
                  <TD style={{ fontWeight:500 }}>{s.name}</TD>
                  {["P","A","L"].map(val => (
                    <TD key={val}>
                      <label style={{ display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                        <input type="radio" name={s.id} checked={attendance[s.id] === val}
                          onChange={() => toggle(s.id, val)}
                          style={{ width:16, height:16, accentColor: val==="P"?theme.primary:val==="A"?theme.danger:theme.warning, cursor:"pointer" }} />
                      </label>
                    </TD>
                  ))}
                  <TD>
                    {attendance[s.id] === "P" && <Badge type="green">Present</Badge>}
                    {attendance[s.id] === "A" && <Badge type="red">Absent</Badge>}
                    {attendance[s.id] === "L" && <Badge type="yellow">Late</Badge>}
                    {!attendance[s.id]        && <span style={{ color:theme.textMuted, fontSize:12 }}>—</span>}
                  </TD>
                </TR>
              ))}
              {classStudents.length === 0 && (
                <TR><TD colSpan={7} style={{ textAlign:"center", color:theme.textMuted }}>No students in {selClass}</TD></TR>
              )}
            </Table>
          </Card>
        </>
      )}

      {/* HISTORY */}
      {tab === "history" && (
        <Card>
          <SectionTitle>Attendance History</SectionTitle>
          <Table headers={["Date","Class","Present","Absent","Late","Total","Rate"]}>
            {[
              ["2024-11-29","Grade 7A",18,2,1,21,"85%"],
              ["2024-11-28","Grade 8B",20,0,2,22,"90%"],
              ["2024-11-27","Grade 9C",14,3,0,17,"82%"],
              ["2024-11-26","Grade 7A",19,1,1,21,"90%"],
              ["2024-11-25","Grade 8B",21,1,0,22,"95%"],
            ].map(([date, cls, p, a, l, total, rate]) => (
              <TR key={date+cls}>
                <TD style={{ fontWeight:600 }}>{date}</TD>
                <TD>{cls}</TD>
                <TD style={{ color:theme.primary, fontWeight:600 }}>{p}</TD>
                <TD style={{ color:theme.danger,  fontWeight:600 }}>{a}</TD>
                <TD style={{ color:theme.warning, fontWeight:600 }}>{l}</TD>
                <TD>{total}</TD>
                <TD style={{ fontWeight:700 }}>{rate}</TD>
              </TR>
            ))}
          </Table>
        </Card>
      )}

      {/* SUMMARY */}
      {tab === "summary" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
          <Card>
            <SectionTitle>Monthly Summary – November 2024</SectionTitle>
            {MOCK_STUDENTS.map((s, i) => {
              const att = 85 + Math.floor(Math.random()*15);
              return (
                <div key={s.id} style={{ marginBottom:14 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:4 }}>
                    <span style={{ fontWeight:500 }}>{s.name} <span style={{ color:theme.textMuted, fontWeight:400 }}>– {s.class}</span></span>
                    <span style={{ fontWeight:700, color: att>=90?theme.primary:att>=75?theme.warning:theme.danger }}>{att}%</span>
                  </div>
                  <div style={{ background:theme.bg, borderRadius:6, height:8, overflow:"hidden" }}>
                    <div style={{ height:"100%", width:`${att}%`, background: att>=90?theme.primary:att>=75?theme.warning:theme.danger, borderRadius:6 }} />
                  </div>
                </div>
              );
            })}
          </Card>
          <Card>
            <SectionTitle>Class Attendance Rates</SectionTitle>
            {[["Grade 7A",92],["Grade 7B",88],["Grade 8A",95],["Grade 8B",87],["Grade 9A",90],["Grade 9C",85]].map(([cls, rate]) => (
              <div key={cls} style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:4 }}>
                  <span style={{ fontWeight:600 }}>{cls}</span>
                  <span style={{ fontWeight:700, color: rate>=90?theme.primary:rate>=80?theme.warning:theme.danger }}>{rate}%</span>
                </div>
                <div style={{ background:theme.bg, borderRadius:6, height:10, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${rate}%`, background: rate>=90?theme.primary:rate>=80?theme.warning:theme.danger, borderRadius:6 }} />
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}
    </PageWrapper>
  );
}
