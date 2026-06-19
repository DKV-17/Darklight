function Course({ title, trainer, duration }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>Trainer: {trainer}</p>
      <p>Duration: {duration}</p>
    </div>
  );
}

export default Course;