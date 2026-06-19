function StudentCard({ name, course, age, city }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
}

export default StudentCard;