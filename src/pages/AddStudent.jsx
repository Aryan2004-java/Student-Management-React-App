import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { StudentContext } from "../context/StudentContext.jsx";

const initialForm = {
  name: "",
  grade: "9th",
  email: "",
  phone: "",
  guardian: "",
};

export default function AddStudent() {
  const { addStudent } = useContext(StudentContext);
  const navigate = useNavigate();

  // useState: one object holding every field in the form, plus a
  // validation-error map and a "just saved" flag for the toast.
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [justAdded, setJustAdded] = useState(null);

  // useRef: grab the name field so we can put the cursor there the
  // instant the page mounts, without waiting on a state update.
  const nameInputRef = useRef(null);

  useEffect(() => {
    document.title = "Roster · Add Student";
    nameInputRef.current?.focus();
  }, []);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function validate() {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.guardian.trim()) nextErrors.guardian = "Guardian name is required.";
    return nextErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const saved = addStudent(form);
    setJustAdded(saved);
    setForm(initialForm);
    nameInputRef.current?.focus();
  }

  return (
    <div className="app-shell">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">New enrollment</p>
          <h1 className="page-title">Add Student</h1>
          <p className="page-sub">Fill in the record below to enroll a new student.</p>
        </div>
      </div>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <label htmlFor="name">Full name</label>
          <input
            ref={nameInputRef}
            id="name"
            type="text"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="e.g. Aisha Khan"
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-row">
          <label htmlFor="grade">Grade</label>
          <select id="grade" value={form.grade} onChange={(e) => updateField("grade", e.target.value)}>
            {["9th", "10th", "11th", "12th"].map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="student@example.com"
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-row">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            placeholder="+91 90000 00000"
          />
        </div>

        <div className="form-row">
          <label htmlFor="guardian">Guardian name</label>
          <input
            id="guardian"
            type="text"
            value={form.guardian}
            onChange={(e) => updateField("guardian", e.target.value)}
            placeholder="e.g. Farah Khan"
          />
          {errors.guardian && <span className="form-error">{errors.guardian}</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Save student
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => justAdded && navigate(`/students/${justAdded.id}`)}
            disabled={!justAdded}
          >
            View last saved →
          </button>
        </div>

        {justAdded && (
          <p className="toast">
            Saved {justAdded.name} as {justAdded.id}.
          </p>
        )}
      </form>
    </div>
  );
}
