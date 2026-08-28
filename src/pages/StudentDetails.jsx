import { useContext, useEffect, useRef } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext.jsx";

export default function StudentDetails() {
  // React Router: read the :id segment out of the URL.
  const { id } = useParams();
  const navigate = useNavigate();

  const { getStudentById, deleteStudent, loading } = useContext(StudentContext);
  const student = getStudentById(id);

  // useRef: count renders without that counter itself causing a re-render
  // (a plain useState counter would trigger an infinite loop here).
  const renderCount = useRef(0);
  renderCount.current += 1;

  useEffect(() => {
    document.title = student ? `Roster · ${student.name}` : "Roster · Not found";
  }, [student]);

  function handleDelete() {
    deleteStudent(id);
    navigate("/");
  }

  if (loading) {
    return (
      <div className="app-shell">
        <div className="empty-state">Fetching student records...</div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="app-shell">
        <div className="page-header">
          <div>
            <h1 className="page-title">Not found</h1>
            <p className="page-sub">No student matches ID {id}.</p>
          </div>
        </div>
        <Link to="/" className="btn btn-ghost">
          ← Back to roster
        </Link>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Student record</p>
          <h1 className="page-title">{student.name}</h1>
        </div>
        <Link to="/" className="btn btn-ghost">
          ← Back to roster
        </Link>
      </div>

      <div className="detail-card">
        <span className="detail-id-stamp">{student.id}</span>
        <h2 className="detail-name">{student.name}</h2>

        <div className="detail-grid">
          <div>
            <div className="detail-field-label">Grade</div>
            <div className="detail-field-value">{student.grade}</div>
          </div>
          <div>
            <div className="detail-field-label">Email</div>
            <div className="detail-field-value">{student.email}</div>
          </div>
          <div>
            <div className="detail-field-label">Phone</div>
            <div className="detail-field-value">{student.phone}</div>
          </div>
          <div>
            <div className="detail-field-label">Guardian</div>
            <div className="detail-field-value">{student.guardian}</div>
          </div>
          <div>
            <div className="detail-field-label">Enrolled</div>
            <div className="detail-field-value">{student.enrolled}</div>
          </div>
        </div>

        <div className="form-actions">
          <button className="btn btn-danger" onClick={handleDelete}>
            Remove student
          </button>
        </div>

        <p className="render-counter">Component render count: {renderCount.current}</p>
      </div>
    </div>
  );
}
