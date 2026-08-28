import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import StudentList from "./pages/StudentList.jsx";
import StudentDetails from "./pages/StudentDetails.jsx";
import AddStudent from "./pages/AddStudent.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/students/:id" element={<StudentDetails />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
