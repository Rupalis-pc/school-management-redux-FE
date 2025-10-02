import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteStudentAsync } from "./studentsSlice";

const StudentDetail = () => {
  const studentId = useParams();
  const dispatch = useDispatch();

  const { students } = useSelector((state) => state.students);

  const studentDetail = students.find((st) => st._id === studentId.id);

  const navigate = useNavigate();

  const deleteStudentHandler = () => {
    dispatch(deleteStudentAsync(studentDetail?._id));
    navigate("/students");
  };

  return (
    <div className="container py-4">
      <h2>Student Detail</h2>
      <p>Name: {studentDetail?.name}</p>
      <p>Age: {studentDetail?.age}</p>
      <p>Grade: {studentDetail?.grade}</p>
      <Link
        to={`/studentForm/edit/${studentDetail?._id}`}
        className="btn btn-warning"
      >
        Edit Details
      </Link>
      &nbsp;
      <button onClick={deleteStudentHandler} className="btn btn-danger">
        Delete
      </button>
    </div>
  );
};

export default StudentDetail;
