function CourseCard({ courseTitle, trainer, duration, fees }) {
  return (
    <div>
      <h2>Course: {courseTitle}</h2>
      <p>Trainer: {trainer}</p>
      <p>Duration: {duration}</p>
      <p>Fees: ₹{fees}</p>
    </div>
  );
}

export default CourseCard;