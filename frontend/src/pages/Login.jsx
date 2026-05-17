import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

function Login() {

  // ✅ navigation create చేయడం
  const navigate = useNavigate();

  // ✅ states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ✅ login function
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      // token save
      localStorage.setItem("token", res.data.token);

      alert("Login Successful ✅");

      // ✅ dashboard కి move అవుతుంది
      navigate("/dashboard");

    } catch (err) {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;