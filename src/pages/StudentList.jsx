import { useContext, useEffect, useMemo, useState } from "react";
import { StudentContext } from "../context/StudentContext.jsx";
import SearchBar from "../components/SearchBar.jsx";
import StudentCard from "../components/StudentCard.jsx";

export default function StudentList() {
  // useContext: pull the shared roster + loading flag straight from the
  // provider, no prop drilling through App/Router.
  const { students, loading } = useContext(StudentContext);

  // useState: local UI state for the search box.
  const [query, setQuery] = useState("");

  // useEffect: side effect that only touches the document, not React
  // state, so it belongs in an effect rather than during render.
  useEffect(() => {
    document.title = "Campus Web · Personal";
  }, []);

  // useMemo: filtering the roster is cheap here, but it's the kind of
  // derived-data computation that should only re-run when its actual
  // inputs (the roster or the query) change, not on every render caused
  // by unrelated state elsewhere in the tree.
  const filteredStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.grade.toLowerCase().includes(q)
    );
  }, [students, query]);

  return (
    <div className="app-shell">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Current term</p>
          <h1 className="page-title">Students</h1>
          <p className="page-sub">
            {loading ? "Loading roster..." : `${students.length} students enrolled`}
          </p>
        </div>
        <SearchBar
          value={query}
          onChange={setQuery}
          resultCount={filteredStudents.length}
          totalCount={students.length}
        />
      </div>

      {loading ? (
        <div className="empty-state">Fetching student records...</div>
      ) : filteredStudents.length === 0 ? (
        <div className="empty-state">
          No students match "{query}". Try a different name, ID, or grade.
        </div>
      ) : (
        <div className="roster-grid">
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </div>
      )}
    </div>
  );
}
