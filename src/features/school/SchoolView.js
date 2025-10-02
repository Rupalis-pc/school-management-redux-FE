import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateSchoolStats } from "./schoolSlice";

const SchoolView = () => {
  const { students } = useSelector((state) => state.students);

  const { stats } = useSelector((state) => state.school);

  const dispatch = useDispatch();

  useEffect(() => {
    if (students.length > 0) {
      const totalStudents = students.length;

      const avgAttendance =
        students.reduce((acc, curr) => acc + curr.attendance, 0) /
        totalStudents;

      const avgMarks =
        students.reduce((acc, curr) => acc + curr.marks, 0) / totalStudents;

      const topStudent = students.reduce((acc, curr) => {
        return curr.marks > acc.marks ? curr : acc;
      });

      dispatch(
        updateSchoolStats({
          totalStudents,
          averageAttendance: avgAttendance,
          averageMarks: avgMarks,
          topStudent,
        })
      );
    }
  }, [students, dispatch]);

  return (
    <div className="container py-4">
      <h1>School View</h1>
      <p>Total Students: {stats.totalStudents}</p>
      <p>Average Attendance: {stats.averageAttendance.toFixed(2)}</p>
      <p>Average Marks: {stats.averageMarks.toFixed(2)}</p>
      <p>Top Student: {stats.topStudent ? stats.topStudent.name : "-"}</p>
    </div>
  );
};

export default SchoolView;
