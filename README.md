# Roster — Student Management App

React + React Router app demonstrating useState, useEffect, useContext,
useMemo, useRef, and client-side routing.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Where each hook is used

- **useState** — `StudentContext.jsx` (roster/loading), `StudentList.jsx` (search query),
  `AddStudent.jsx` (form fields, errors, toast)
- **useEffect** — `StudentContext.jsx` (simulated fetch on mount), each page
  (sets `document.title`), `SearchBar.jsx` (autofocus on mount)
- **useContext** — `StudentList.jsx`, `StudentDetails.jsx`, `AddStudent.jsx`
  all read from `StudentContext` instead of prop drilling
- **useMemo** — `StudentList.jsx` (`filteredStudents`, recomputed only when
  `students` or `query` change)
- **useRef** — `SearchBar.jsx` and `AddStudent.jsx` (imperative focus),
  `StudentDetails.jsx` (render counter that doesn't trigger re-renders)
- **React Router** — `main.jsx` (`BrowserRouter`), `App.jsx` (`Routes`/`Route`),
  `Navbar.jsx` (`NavLink`), `StudentCard.jsx` (`Link`), `StudentDetails.jsx`
  (`useParams`, `useNavigate`)
