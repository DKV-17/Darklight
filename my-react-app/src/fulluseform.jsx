import { useState } from "react";

function FullUserForm() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
  });

  return (
    <div>
      <h2>Full User Form</h2>

      <input
        type="text"
        placeholder="Enter name"
        onChange={(e) => setUser({ ...user, name: e.target.value })}
      />

      <br /><br />

      <input
        type="email"
        placeholder="Enter email"
        onChange={(e) => setUser({ ...user, email: e.target.value })}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter phone"
        onChange={(e) => setUser({ ...user, phone: e.target.value })}
      />

      <h3>Name: {user.name}</h3>
      <h3>Email: {user.email}</h3>
      <h3>Phone: {user.phone}</h3>
    </div>
  );
}

export default FullUserForm;