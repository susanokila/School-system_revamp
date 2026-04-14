import { useState } from "react";
import { MOCK_STUDENTS, MOCK_EXAMS, MOCK_GRADES, theme } from "../data/mockData";
import { Card, Btn, Input, Select, Modal, StatCard, PageWrapper, SectionTitle, TabBar, Table, TR, TD, Badge, ProgressBar } from "../components/UI";

const getGrade = score => {
  if (score >= 90) return ["A+", "green"];
  if (score >= 80) return ["A",  "green"];
  if (score >= 70) return ["B",  "blue" ];
  if (score >= 60) return ["C",  "yellow"];
  if (score >= 50) return ["D",  "yellow"];
  return ["E", "red"];
};

const TABS = [
  { id:"exams",  label:"Exam Schedule" },
  { id:"grades", label:"Grades"        },
  { id:"analysis",label:"Analysis"     },
];

export default function ExamsPage() {
  const [tab,      setTab]      = useState("exams");
  const [exams,    setExams]    = useState(MOCK_EXAMS);
  const [showAdd,  setShowAdd]  = useState(false);
  const [newExam,  setNewExam]  = useState({ name:"", class:"Grade 7A", date:"", subject:"Mathematics", maxScore:100 });

  const addExam = () => {
    if (!newExam.name || !newExam.date) return;
    setExams([...exams, { id:`E${exams.length+1}`, ...newExam }]);
    setNewExam({ name:"", class:"Grade 7A", date:"", subject:"Mathematics", maxScore:100 });
    setShowAdd(false);
  };

  // Build per-student score rows
  const studentRows = MOCK_STUDENTS.map(s => {
    const g = MOCK_GRADES.find(gr => gr.studentId === s.id);
    const score = g ? g.score : Math.floor(Math.random() * 35 + 55);
    const [grade, badgeType] = getGrade(score);
    return { ...s, score, grade, badgeType, remarks: g?.remarks || (score >= 75 ? "Good" : score >= 50 ? "Average" : "Needs improvement") };
  }).sort((a,b) => b.score - a.score);

  const avg = Math.round(studentRows.reduce((a,s) => a+s.score, 0) / studentRows.length);

  return (
    <PageWrapper>
      {showAdd && (
        <Modal title="Add New Exam" onClose={() => setShowAdd(false)}>
          <Input label="Exam Name"     value={newExam.name}     onChange={v => setNewExam({...newExam, name:v})}     placeholder="e.g. Term 1 Mid-Term" />
          <Select label="Class"        value={newExam.class}    onChange={v => setNewExam({...newExam, class:v})}    options={["Grade 7A","Grade 7B","Grade 8A","Grade 8B","Grade 9C"]} />
          <Select label="Subject"      value={newExam.subject}  onChange={v => setNewExam({...newExam, subject:v})}  options={["Mathematics","Science","English","Kiswahili","Social Studies","CRE"]} />
          <Input label="Date"          value={newExam.date}     onChange={v => setNewExam({...newExam, date:v})}     type="date" />
          <Input label="Maximum Score" value={newExam.maxScore} onChange={v => setNewExam({...newExam, maxScore:Number(v)})} type="number" />
          <div style={{ display:"flex", gap:10, marginTop:8 }}>
            <Btn onClick={addExam}>Save Exam</Btn>
            <Btn color="ghost" onClick={() => setShowAdd(false)}>Cancel</Btn>
          </div>
        </Modal>
      )}

      <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:28 }}>
        <StatCard icon="📝" label="Total Exams"     value={exams.length}       color={theme.primary}  />
        <StatCard icon="📊" label="Average Score"   value={`${avg}%`}          color={theme.accent}   />
        <StatCard icon="🏆" label="Top Performer"   value={studentRows[0]?.name.split(" ")[0]} color={theme.info} sub={`Score: ${studentRows[0]?.score}`} />
        <StatCard icon="⚠️" label="Below Average"   value={studentRows.filter(s=>s.score<50).length} color={theme.danger} sub="Need extra support" />
      </div>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:0 }}>
        <TabBar tabs={TABS} active={tab} onChange={setTab} />
        {tab === "exams" && <Btn size="sm" onClick={() => setShowAdd(true)} style={{ marginBottom:24 }}>+ Add Exam</Btn>}
      </div>

      {/* EXAMS */}
      {tab === "exams" && (
        <Card>
          <SectionTitle>Exam Schedule</SectionTitle>
          <Table headers={["Exam ID","Exam Name","Class","Subject","Date","Max Score","Action"]}>
            {exams.map(e => (
              <TR key={e.id}>
                <TD style={{ fontWeight:600, color:theme.primary }}>{e.id}</TD>
                <TD style={{ fontWeight:500 }}>{e.name}</TD>
                <TD>{e.class}</TD>
                <TD>{e.subject}</TD>
                <TD>{e.date}</TD>
                <TD>{e.maxScore}</TD>
                <TD><Btn size="sm" onClick={() => setTab("grades")}>View Grades</Btn></TD>
              </TR>
            ))}
          </Table>
        </Card>
      )}

      {/* GRADES */}
      {tab === "grades" && (
        <Card>
          <SectionTitle>Student Grades</SectionTitle>
          <Table headers={["Pos","Student","Class","Subject","Score / 100","Grade","Remarks"]}>
            {studentRows.map((s, i) => (
              <TR key={s.id}>
                <TD style={{ fontWeight:700, color: i===0?theme.accent:i===1?"#aaa":i===2?"#cd7f32":theme.textMuted }}>
                  {i===0?"🥇":i===1?"🥈":i===2?"🥉":i+1}
                </TD>
                <TD style={{ fontWeight:600 }}>{s.name}</TD>
                <TD>{s.class}</TD>
                <TD>{s.club === "Science Club" ? "Mathematics" : "Science"}</TD>
                <TD style={{ minWidth:160 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <span style={{ fontWeight:600, minWidth:28 }}>{s.score}</span>
                    <div style={{ flex:1 }}><ProgressBar value={s.score} /></div>
                  </div>
                </TD>
                <TD><Badge type={s.badgeType}>{s.grade}</Badge></TD>
                <TD style={{ color:theme.textMuted, fontSize:12 }}>{s.remarks}</TD>
              </TR>
            ))}
          </Table>
        </Card>
      )}

      {/* ANALYSIS */}
      {tab === "analysis" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
          <Card>
            <SectionTitle>Score Distribution</SectionTitle>
            {[["90–100","A+",theme.accent],["80–89","A",theme.primary],["70–79","B",theme.info],["60–69","C",theme.warning],["50–59","D","#f97316"],["0–49","E",theme.danger]].map(([range, grade, col]) => {
              const lo = parseInt(range); const hi = parseInt(range.split("–")[1]);
              const count = studentRows.filter(s => s.score >= lo && s.score <= hi).length;
              return (
                <div key={range} style={{ marginBottom:12 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:4 }}>
                    <span style={{ fontWeight:600 }}>{grade} ({range})</span>
                    <span style={{ fontWeight:700, color:col }}>{count} student{count!==1?"s":""}</span>
                  </div>
                  <ProgressBar value={count} max={studentRows.length} color={col} />
                </div>
              );
            })}
          </Card>
          <Card>
            <SectionTitle>Performance Summary</SectionTitle>
            {[
              ["Class Average",     `${avg}%`,                         theme.primary],
              ["Highest Score",     `${studentRows[0]?.score}%`,       theme.accent],
              ["Lowest Score",      `${studentRows[studentRows.length-1]?.score}%`, theme.danger],
              ["Pass Rate (≥50)",   `${Math.round(studentRows.filter(s=>s.score>=50).length/studentRows.length*100)}%`, theme.info],
              ["Distinctions (≥75)",`${studentRows.filter(s=>s.score>=75).length} students`, theme.warning],
            ].map(([label, val, col]) => (
              <div key={label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 0", borderBottom:`1px solid ${theme.border}` }}>
                <span style={{ fontSize:13 }}>{label}</span>
                <span style={{ fontWeight:700, color:col, fontSize:16 }}>{val}</span>
              </div>
            ))}
          </Card>
        </div>
      )}
    </PageWrapper>
  );
}
