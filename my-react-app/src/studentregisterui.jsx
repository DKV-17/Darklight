import { useState } from "react";

function StudentRegistrationUI() {

  const [student, setStudent] = useState({
    name: "",
    course: "",
    email: ""
  });

  return (
    <div>
      <h2>Student Registration Form</h2>

      <input
        type="text"
        placeholder="Enter Student Name"
        onChange={(e) =>
          setStudent({ ...student, name: e.target.value })
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter Course"
        onChange={(e) =>
          setStudent({ ...student, course: e.target.value })
        }
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) =>
          setStudent({ ...student, email: e.target.value })
        }
      />

      <hr />

      <h3>Student Details</h3>

      <p>Name: {student.name}</p>
      <p>Course: {student.course}</p>
      <p>Email: {student.email}</p>

    </div>
  );
}

export default StudentRegistrationUI;