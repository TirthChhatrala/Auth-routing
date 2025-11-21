import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

function Dashboard() {
  const dispatch = useDispatch();

  return (
    <div className="page">
      <h1>Dashboard (Protected)</h1>
      <button onClick={() => dispatch(logout())}>Logout</button>
    </div>
  );
}

export default Dashboard;
