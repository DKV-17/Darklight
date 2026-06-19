import { useState } from "react";

function StudentProfileState() {
  const [student, setStudent] = useState({
    name: "Deepal",
    course: "React JS",
    city: "Chennai",
  });

  const updateStudent = () => {
    setStudent({
      name: "Priya",
      course: "Python Full Stack",
      city: "Madurai",
    });
  };

  return (
    <div>
      <h2>Student Profile</h2>
      <p>Name: {student.name}</p>
      <p>Course: {student.course}</p>
      <p>City: {student.city}</p>

      <button onClick={updateStudent}>Update Student</button>
    </div>
  );
}

export default StudentProfileState;