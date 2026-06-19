import { useState } from "react";

function LoginStatus() {
  const [login, setLogin] = useState("LoggedOut");

  return (
    <div>
      <h2>Status: {login}</h2>

      <button onClick={() => setLogin(login === "LoggedOut" ? "LoggedIn" : "LoggedOut")}>
        Login / Logout
      </button>
    </div>
  );
}

export default LoginStatus;