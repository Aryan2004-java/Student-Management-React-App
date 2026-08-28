import { Link } from "react-router-dom";

export default function StudentCard({ student }) {
  return (
    <Link to={`/students/${student.id}`} className="student-card">
      <div className="student-card-id">{student.id}</div>
      <h3 className="student-card-name">{student.name}</h3>
      <div className="student-card-meta">
        <span>{student.email}</span>
        <span className="student-card-grade">{student.grade}</span>
      </div>
    </Link>
  );
}
