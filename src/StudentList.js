function StudentList() {

  const students = ["Rahul", "Abhi", "Priya", "Vivek"];

  return (
    <div>
      <h2>Student List</h2>

      <ul>
        {students.map((student, index) => (
          <li key={index}>{student}</li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;