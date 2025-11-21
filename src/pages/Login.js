import { useDispatch } from "react-redux";
import { login } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [input, setInput] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setInput({ ...input, [e.target.name]: e.target.value });

  const handleLogin = () => {
    const savedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!savedUser) return alert("No user found. Please register first!");

    if (savedUser.email === input.email && savedUser.password === input.password) {
      dispatch(login(input.email));
      navigate("/dashboard");
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="page">
      <h2>Login</h2>

      <input name="email" placeholder="Enter email" onChange={handleChange} />
      <input name="password" type="password" placeholder="Enter password" onChange={handleChange} />

      <button onClick={handleLogin}>Login</button>

      <button className="link-button" onClick={() => navigate("/forgot-password")}>
        Forgot Password?
      </button>
    </div>
  );
}

export default Login;
