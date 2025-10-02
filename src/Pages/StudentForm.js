import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addStudentAsync,
  updateStudentAsync,
} from "../features/students/studentsSlice";
import { useNavigate, useParams } from "react-router-dom";

const StudentForm = ({ isEdit }) => {
  const dispatch = useDispatch();
  const editId = useParams();
  const navigate = useNavigate();

  //Local form state
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");
  const [gender, setGender] = useState("");
  const [attendance, setAttendance] = useState(""); // Only if editing
  const [marks, setMarks] = useState(""); // Only if editing

  const { students } = useSelector((state) => state.students);

  //Update form when existing student changes
  useEffect(() => {
    if (isEdit && students.length > 0) {
      const existingStudent = students.find((st) => st._id === editId.id);

      if (existingStudent) {
        setName(existingStudent.name || "");
        setAge(existingStudent.age || "");
        setGrade(existingStudent.grade || "");
        setGender(existingStudent.gender || "");
        setAttendance(existingStudent.attendance);
        setMarks(existingStudent.marks);
      } else {
        // reset form for add
        setName("");
        setAge("");
        setGrade("");
        setGender("");
      }
    }
  }, [isEdit, students, editId.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await dispatch(
          updateStudentAsync({
            id: editId.id,
            updatedData: { name, age, grade, gender, attendance, marks },
          })
        ).unwrap();
      } else {
        await dispatch(addStudentAsync({ name, age, grade, gender })).unwrap();
      }
      navigate("/students");
    } catch (error) {
      console.error("Failed to save student:", error);
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <h1 className="py-4">{isEdit ? "Edit Student" : "Add Student"}</h1>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />{" "}
        <br />
        <br />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />{" "}
        <br /> <br />
        <input
          type="text"
          placeholder="Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />{" "}
        <br /> <br />
        <label>Gender: </label> &nbsp;
        <input
          type="radio"
          value="male"
          checked={gender === "male"}
          onChange={(e) => setGender(e.target.value)}
        />{" "}
        Male &nbsp;
        <input
          type="radio"
          value="female"
          checked={gender === "female"}
          onChange={(e) => setGender(e.target.value)}
        />{" "}
        Female <br /> <br />
        {isEdit && (
          <>
            <input
              type="number"
              placeholder="Attendance (%)"
              value={attendance}
              onChange={(e) => setAttendance(e.target.value)}
            />
            <br />
            <br />
            <input
              type="number"
              placeholder="Marks"
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
            />
            <br />
            <br />
          </>
        )}
        <button type="submit">{isEdit ? "Update" : "Add"}</button>
      </form>
    </div>
  );
};

export default StudentForm;
