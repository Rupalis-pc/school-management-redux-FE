import { Link } from "react-router-dom";
import StudentList from "./StudentList";

const StudentView = () => {
  return (
    <div className="container py-4">
      <section>
        <h1>Student View</h1>
        <Link to="/studentForm" className="btn btn-warning">
          Add Student
        </Link>
      </section>
      <section className="py-4">
        <StudentList />
      </section>
    </div>
  );
};

export default StudentView;

// const store = configureStore({
//   reducer: {
//     students: studentsReducer,
//   },
// });

// actual state looks like:
// state = {
//     students: {
//       students: [...],
//       status: "...",
//       error: null
//     }
//   }
