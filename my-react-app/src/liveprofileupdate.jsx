import { useState } from "react";

function LiveProfileUpdater() {

  const [profile, setProfile] = useState({
    name: "",
    age: "",
    city: ""
  });

  return (
    <div>
      <h2>Live Profile Updater</h2>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) =>
          setProfile({ ...profile, name: e.target.value })
        }
      />

      <br /><br />

      <input
        type="number"
        placeholder="Enter Age"
        onChange={(e) =>
          setProfile({ ...profile, age: e.target.value })
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter City"
        onChange={(e) =>
          setProfile({ ...profile, city: e.target.value })
        }
      />

      <hr />

      <h3>Name: {profile.name}</h3>
      <h3>Age: {profile.age}</h3>
      <h3>City: {profile.city}</h3>
    </div>
  );
}

export default LiveProfileUpdater;