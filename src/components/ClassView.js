import { useState } from "react";
import { useSelector } from "react-redux";

const ClassView = () => {
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const { students } = useSelector((state) => state.students);

  const handleFilterChange = (e) => {
    setFilter(e.target.value);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const filteredStudents =
    filter === "all" ? students : students.filter((st) => st.gender === filter);

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "marks") return a.marks - b.marks;
    if (sortBy === "attendance") return a.attendance - b.attendance;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="container py-4">
      <h1>Class View</h1>
      <label>Filter by Gender: </label>&nbsp;
      <select onChange={handleFilterChange}>
        <option value="all">All</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
      <br />
      <br />
      <label>Sort By: </label>&nbsp;
      <select onChange={handleSortChange}>
        <option value="name">Name</option>
        <option value="marks">Marks</option>
        <option value="attendance">Attendance</option>
      </select>
      <br />
      <br />
      <ul>
        {sortedStudents.map((st) => (
          <li key={st._id}>
            {st.name} - {st.gender} - Marks: {st.marks} - Attendance:{" "}
            {st.attendance}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ClassView;
