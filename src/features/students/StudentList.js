import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const StudentList = () => {
    const { students, status, error } = useSelector((state) => state.students);
  return (
    <>
      <h2>Student List</h2>
      {status === "loading" && <p>Loading....</p>}
      {error && <p>{error}</p>}
      {students?.length > 0 && (
        <ul>
          {students?.map((s) => (
            <li key={s._id}>
              <Link to={"/student/" + s._id}>
                {s.name} (Age: {s.age}){" "}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default StudentList;
