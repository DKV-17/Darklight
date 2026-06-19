function EmployeeCard({ name, department, role, email }) {
  return (
    <div>
      <h2>Employee Name: {name}</h2>
      <p>Department: {department}</p>
      <p>Role: {role}</p>
      <p>Email: {email}</p>
    </div>
  );
}

export default EmployeeCard;