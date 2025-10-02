import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Students from "./features/students/Students";
import StudentForm from "./Pages/StudentForm";
import StudentDetail from "./features/students/StudentDetail";
import ClassView from "./components/ClassView";
import SchoolView from "./features/school/SchoolView";
import { useDispatch } from "react-redux";
import { fetchStudents } from "./features/students/studentsSlice";
import { useEffect } from "react";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchStudents());
  }, []);
  
  return (
    <Router>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Students />} />
          <Route path="/studentForm" element={<StudentForm isEdit={false} />} />
          <Route path="/students" element={<Students />} />
          <Route path="/student/:id" element={<StudentDetail />} />
          <Route
            path="/studentForm/edit/:id"
            element={<StudentForm isEdit={true} />}
          />
          <Route path="/classes" element={<ClassView />} />
          <Route path="/school" element={<SchoolView />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
