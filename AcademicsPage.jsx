import { Card, StatCard, PageWrapper, SectionTitle, Table, TR, TD, Badge } from "../components/UI";
import { MOCK_STAFF, theme } from "../data/mockData";

const TIMETABLE = [
  { time:"8:00–8:45",  mon:"Mathematics",   tue:"English",       wed:"Science",      thu:"Social Studies", fri:"CRE"       },
  { time:"8:45–9:30",  mon:"Science",        tue:"Mathematics",   wed:"English",      thu:"Kiswahili",      fri:"Art & Craft"},
  { time:"9:30–10:15", mon:"English",        tue:"Kiswahili",     wed:"Mathematics",  thu:"Science",        fri:"Music"     },
  { time:"10:15–10:30",mon:"BREAK",          tue:"BREAK",         wed:"BREAK",        thu:"BREAK",          fri:"BREAK"     },
  { time:"10:30–11:15",mon:"Kiswahili",      tue:"Social Studies",wed:"CRE",          thu:"Mathematics",    fri:"Science"   },
  { time:"11:15–12:00",mon:"Social Studies", tue:"Science",       wed:"Kiswahili",    thu:"English",        fri:"PE"        },
  { time:"12:00–1:00", mon:"LUNCH",          tue:"LUNCH",         wed:"LUNCH",        thu:"LUNCH",          fri:"LUNCH"     },
  { time:"1:00–1:45",  mon:"CRE",            tue:"Art",           wed:"PE",           thu:"Music",          fri:"Mathematics"},
  { time:"1:45–2:30",  mon:"PE",             tue:"Music",         wed:"Art",          thu:"CRE",            fri:"English"   },
];

const COLORS = {
  Mathematics:"#d1fae5", Science:"#dbeafe", English:"#fef3c7",
  Kiswahili:"#fce7f3", "Social Studies":"#e0e7ff", CRE:"#ecfdf5",
  Music:"#fef9c3", PE:"#fee2e2", "Art & Craft":"#ede9fe", Art:"#ede9fe",
  BREAK:"#f3f4f6", LUNCH:"#f3f4f6",
};

export default function AcademicsPage() {
  return (
    <PageWrapper>
      <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:28 }}>
        <StatCard icon="📋" label="Subjects Offered"  value={8}         color={theme.primary} />
        <StatCard icon="👨‍🏫" label="Class Teachers"    value={MOCK_STAFF.length} color={theme.info}    />
        <StatCard icon="📅" label="Current Term"      value="Term 3"    color={theme.warning} sub="2024 / 2025 Academic Year" />
        <StatCard icon="🏫" label="Total Classes"     value={7}         color={theme.accent}  />
      </div>

      {/* Timetable */}
      <Card style={{ marginBottom:20 }}>
        <SectionTitle>Weekly Timetable – Grade 7A</SectionTitle>
        <div style={{ overflowX:"auto" }}>
          <table style={{ borderCollapse:"collapse", width:"100%", minWidth:620 }}>
            <thead>
              <tr>
                <th style={{ background:theme.primaryDark, color:"white", padding:"10px 14px", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>Time</th>
                {["Monday","Tuesday","Wednesday","Thursday","Friday"].map(d => (
                  <th key={d} style={{ background:theme.primaryDark, color:"white", padding:"10px 14px", fontSize:12, fontFamily:"'DM Sans',sans-serif" }}>{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TIMETABLE.map((row, i) => (
                <tr key={i}>
                  <td style={{ padding:"9px 14px", borderBottom:`1px solid ${theme.border}`, fontSize:12, fontWeight:600, color:theme.textMuted, whiteSpace:"nowrap", fontFamily:"'DM Sans',sans-serif" }}>{row.time}</td>
                  {[row.mon, row.tue, row.wed, row.thu, row.fri].map((subj, j) => (
                    <td key={j} style={{
                      padding:"9px 14px", fontSize:12, textAlign:"center",
                      background: COLORS[subj] || "white",
                      borderBottom:`1px solid ${theme.border}`,
                      fontWeight: subj==="BREAK"||subj==="LUNCH" ? 700 : 400,
                      color: subj==="BREAK"||subj==="LUNCH" ? theme.textMuted : theme.primaryDark,
                      fontFamily:"'DM Sans',sans-serif",
                    }}>{subj}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        {/* Subjects & Teachers */}
        <Card>
          <SectionTitle>Subjects & Teachers</SectionTitle>
          <Table headers={["Subject","Teacher","Classes","Status"]}>
            {[
              ["Mathematics",    "Mr. James Oloo",     "All Grades"],
              ["Science",        "Mrs. Fatuma Hassan", "All Grades"],
              ["English",        "Mr. Kevin Ndung'u",  "All Grades"],
              ["Kiswahili",      "Mrs. Achieng",       "All Grades"],
              ["Social Studies", "Mr. Mwangi",         "All Grades"],
              ["CRE",            "Mrs. Otieno",        "Grades 7–9" ],
              ["PE & Sports",    "Mr. Kiplangat",      "All Grades"],
              ["Art & Music",    "Ms. Wambua",         "Grades 7–8" ],
            ].map(([s, t, c]) => (
              <TR key={s}>
                <TD style={{ fontWeight:500 }}>{s}</TD>
                <TD>{t}</TD>
                <TD>{c}</TD>
                <TD><Badge type="green">Active</Badge></TD>
              </TR>
            ))}
          </Table>
        </Card>

        {/* Calendar */}
        <Card>
          <SectionTitle>Academic Calendar 2025</SectionTitle>
          {[
            ["Term 1", "Jan 6 – Apr 4",   "green",  "Ongoing"  ],
            ["Term 2", "May 5 – Aug 1",   "blue",   "Upcoming" ],
            ["Term 3", "Sep 1 – Nov 14",  "blue",   "Upcoming" ],
          ].map(([term, dates, col, status]) => (
            <div key={term} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 0", borderBottom:`1px solid ${theme.border}` }}>
              <div>
                <div style={{ fontWeight:700, fontSize:15, color:theme.primaryDark }}>{term}</div>
                <div style={{ fontSize:12, color:theme.textMuted, marginTop:2 }}>{dates}, 2025</div>
              </div>
              <Badge type={col}>{status}</Badge>
            </div>
          ))}

          <div style={{ marginTop:20 }}>
            <div style={{ fontWeight:600, fontSize:13, color:theme.primaryDark, marginBottom:12 }}>Key Events</div>
            {[
              ["Mar 14", "Mid-Term Break"],
              ["Apr 4",  "Term 1 End / Holidays"],
              ["Jun 6",  "Mid-Term Break"],
              ["Aug 29", "Term 2 Prize Giving"],
              ["Nov 14", "End of Year Ceremony"],
            ].map(([date, evt]) => (
              <div key={evt} style={{ display:"flex", gap:12, marginBottom:8, fontSize:13 }}>
                <span style={{ fontWeight:600, color:theme.primary, minWidth:48 }}>{date}</span>
                <span style={{ color:theme.text }}>{evt}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
}
