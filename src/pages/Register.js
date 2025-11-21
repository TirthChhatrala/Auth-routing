import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    if (!userData.name || !userData.email || !userData.password) {
      alert("All fields are required!");
      return;
    }

    // Save user in localStorage
    localStorage.setItem("registeredUser", JSON.stringify(userData));

    alert("Registration successful!");
    navigate("/login");
  };

  return (
    <div className="page">
      <h2>Register</h2>

      <input
        name="name"
        placeholder="Enter your name"
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Enter your email"
        onChange={handleChange}
      />

      <input
        name="password"
        type="password"
        placeholder="Enter your password"
        onChange={handleChange}
      />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;
