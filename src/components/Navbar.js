import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h3 className="logo">Auth Routing</h3>

      <div className="links">
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </nav>
  );
}

export default Navbar;
