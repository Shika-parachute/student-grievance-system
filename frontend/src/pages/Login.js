import { useState } from "react";
import axios from "axios";

function Login() {
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const handleLogin = async () => {
    if (!data.email || !data.password) {
      return alert("Fill all fields");
    }

    try {
      const res = await axios.post("http://localhost:5000/api/login", data);

      // 🔐 token save
      localStorage.setItem("token", res.data.token);

      alert("Login success");

      // 🔥 redirect to dashboard
      window.location.href = "/dashboard";

    } catch (err) {
      console.log(err.response);
      alert(err.response?.data?.msg || "Login failed");
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={data.email}
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        value={data.password}
        onChange={(e) => setData({ ...data, password: e.target.value })}
      />

      <button onClick={handleLogin}>Login</button>

      <p>
        New user? <a href="/">Register</a>
      </p>
    </div>
  );
}

export default Login;