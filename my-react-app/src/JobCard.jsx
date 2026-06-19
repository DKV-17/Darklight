function JobCard({ company, role, salary, location }) {
  return (
    <div>
      <h2>Company: {company}</h2>
      <p>Role: {role}</p>
      <p>Salary: {salary}</p>
      <p>Location: {location}</p>
    </div>
  );
}

export default JobCard;