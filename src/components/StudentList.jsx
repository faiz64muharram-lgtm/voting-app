import { students } from "../data/studentData";
import StudentProfile from "./StudentProfile";

function StudentList() {
  return (
    <div className="student-list">
      <h2>👥 Daftar Siswa</h2>
      <div className="student-grid">
        {students.map((s) => (
          <StudentProfile key={s.id} {...s} />
        ))}
      </div>
    </div>
  );
}

export default StudentList;
