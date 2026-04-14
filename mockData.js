export const theme = {
  primary: "#1a6b3a",
  primaryLight: "#2d9e58",
  primaryDark: "#0f3d20",
  accent: "#4cca7a",
  accentSoft: "#a8e6be",
  bg: "#f0faf4",
  bgCard: "#ffffff",
  bgSidebar: "#0f3d20",
  text: "#0d2a18",
  textMuted: "#5a7a65",
  textLight: "#ffffff",
  border: "#c3e6d0",
  danger: "#e05252",
  warning: "#e89c2f",
  info: "#3a8fd4",
  shadow: "0 4px 24px rgba(15,61,32,0.10)",
};

export const MOCK_STUDENTS = [
  { id: "S001", name: "Alice Mwangi", class: "Grade 7A", category: "Regular", club: "Science Club", fee: 15000, paid: 15000, status: "Active", gender: "Female", parent: "Jane Mwangi", phone: "+254712345678", email: "alice@school.com", admitDate: "2023-01-10", regno: "REG2023001" },
  { id: "S002", name: "Brian Otieno", class: "Grade 7A", category: "Sponsored", club: "Drama Club", fee: 15000, paid: 10000, status: "Active", gender: "Male", parent: "Peter Otieno", phone: "+254723456789", email: "brian@school.com", admitDate: "2023-01-10", regno: "REG2023002" },
  { id: "S003", name: "Carol Njeri", class: "Grade 8B", category: "Regular", club: "Music Club", fee: 16000, paid: 16000, status: "Active", gender: "Female", parent: "Mary Njeri", phone: "+254734567890", email: "carol@school.com", admitDate: "2022-01-15", regno: "REG2022003" },
  { id: "S004", name: "David Kamau", class: "Grade 8B", category: "Regular", club: "Sports Club", fee: 16000, paid: 8000, status: "Active", gender: "Male", parent: "John Kamau", phone: "+254745678901", email: "david@school.com", admitDate: "2022-01-15", regno: "REG2022004" },
  { id: "S005", name: "Eva Wanjiku", class: "Grade 9C", category: "Bursary", club: "Debate Club", fee: 18000, paid: 18000, status: "Active", gender: "Female", parent: "Grace Wanjiku", phone: "+254756789012", email: "eva@school.com", admitDate: "2021-01-20", regno: "REG2021005" },
  { id: "S006", name: "Frank Kipchoge", class: "Grade 9C", category: "Regular", club: "Athletics", fee: 18000, paid: 12000, status: "Pending", gender: "Male", parent: "Samuel Kipchoge", phone: "+254767890123", email: "frank@school.com", admitDate: "2021-01-20", regno: "REG2021006" },
];

export const MOCK_STAFF = [
  { id: "T001", name: "Mr. James Oloo", role: "Mathematics Teacher", subject: "Mathematics", phone: "+254711111111", email: "james@school.com", salary: 55000, status: "Active" },
  { id: "T002", name: "Mrs. Fatuma Hassan", role: "Science Teacher", subject: "Science", phone: "+254722222222", email: "fatuma@school.com", salary: 52000, status: "Active" },
  { id: "T003", name: "Mr. Kevin Ndung'u", role: "English Teacher", subject: "English", phone: "+254733333333", email: "kevin@school.com", salary: 50000, status: "Active" },
  { id: "T004", name: "Ms. Sarah Akinyi", role: "Principal", subject: "Administration", phone: "+254744444444", email: "sarah@school.com", salary: 80000, status: "Active" },
];

export const MOCK_EXAMS = [
  { id: "E001", name: "Term 1 Mid-Term", class: "Grade 7A", date: "2024-03-15", subject: "Mathematics", maxScore: 100 },
  { id: "E002", name: "Term 1 End-Term", class: "Grade 7A", date: "2024-04-20", subject: "Science", maxScore: 100 },
  { id: "E003", name: "Term 2 Mid-Term", class: "Grade 8B", date: "2024-07-10", subject: "English", maxScore: 100 },
];

export const MOCK_GRADES = [
  { studentId: "S001", examId: "E001", score: 88, grade: "A", remarks: "Excellent" },
  { studentId: "S002", examId: "E001", score: 72, grade: "B", remarks: "Good" },
  { studentId: "S003", examId: "E003", score: 95, grade: "A+", remarks: "Outstanding" },
  { studentId: "S004", examId: "E003", score: 61, grade: "C", remarks: "Average" },
  { studentId: "S005", examId: "E002", score: 90, grade: "A+", remarks: "Excellent" },
  { studentId: "S006", examId: "E002", score: 55, grade: "D", remarks: "Needs improvement" },
];

export const MOCK_BOOKS = [
  { id: "B001", title: "Advanced Mathematics", author: "Prof. Kamau", class: "Grade 9", copies: 30, available: 18, category: "Textbook" },
  { id: "B002", title: "Biology for Kenya", author: "Dr. Achieng", class: "Grade 8", copies: 25, available: 25, category: "Textbook" },
  { id: "B003", title: "The River Between", author: "Ngugi wa Thiong'o", class: "All", copies: 15, available: 10, category: "Novel" },
  { id: "B004", title: "A History of East Africa", author: "B. Ogot", class: "All", copies: 20, available: 15, category: "Reference" },
];

export const MOCK_MATERIALS = [
  { id: "M001", title: "Algebra Notes – Grade 7", grade: "Grade 7A", subject: "Mathematics", type: "PDF", uploadedBy: "Mr. James Oloo", date: "2024-10-01" },
  { id: "M002", title: "Photosynthesis Diagrams", grade: "Grade 8B", subject: "Science", type: "Image", uploadedBy: "Mrs. Fatuma Hassan", date: "2024-10-05" },
  { id: "M003", title: "Essay Writing Guide", grade: "Grade 9C", subject: "English", type: "Doc", uploadedBy: "Mr. Kevin Ndung'u", date: "2024-10-12" },
];

export const MOCK_SMS = [
  { id: "SM001", to: "All Parents", message: "School reopens Monday 6th January 2025.", date: "2024-12-20", status: "Sent" },
  { id: "SM002", to: "Grade 7A Parents", message: "Exam results are ready. Visit school to collect.", date: "2024-11-30", status: "Sent" },
];

export const MOCK_ACTIVITIES = [
  { id: "A001", name: "Annual Sports Day", date: "2024-11-15", category: "Sports", participants: 120, status: "Upcoming" },
  { id: "A002", name: "Science Fair", date: "2024-10-20", category: "Academic", participants: 60, status: "Completed" },
  { id: "A003", name: "Drama Night", date: "2024-12-05", category: "Arts", participants: 45, status: "Upcoming" },
  { id: "A004", name: "Inter-School Debate", date: "2024-09-28", category: "Academic", participants: 20, status: "Completed" },
];

export const MOCK_TRANSACTIONS = [
  { id: "T001", student: "Alice Mwangi", amount: 15000, type: "Credit", method: "Mpesa", date: "2024-01-15", ref: "QJK1234567" },
  { id: "T002", student: "Brian Otieno", amount: 10000, type: "Credit", method: "Bank", date: "2024-02-01", ref: "BNK789012" },
  { id: "T003", student: "Carol Njeri", amount: 16000, type: "Credit", method: "Mpesa", date: "2024-01-12", ref: "QJK2345678" },
  { id: "T004", student: "Eva Wanjiku", amount: 18000, type: "Credit", method: "Cash", date: "2024-01-10", ref: "CSH001" },
];
