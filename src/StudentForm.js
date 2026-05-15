import { useState } from 'react';

function StudentForm() {

  const [name, setName] = useState('');
  const [students, setStudents] = useState([]);

  const addStudent = () => {

    setStudents([...students, name]);

    setName('');
  };

  return (
    <div>

      <h2>Student Form</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addStudent}>Add</button>

      <table border="1">

        <tr>
          <th>Student Name</th>
        </tr>

        {students.map((student, index) => (
          <tr key={index}>
            <td>{student}</td>
          </tr>
        ))}

      </table>

    </div>
  );
}

export default StudentForm;