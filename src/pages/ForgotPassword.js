import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [step2, setStep2] = useState(false); 

  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  // STEP – 1 : Check user email
  const handleEmailCheck = () => {
    const savedUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!savedUser) {
      alert("No registered user found!");
      return;
    }

    if (savedUser.email === email) {
      setStep2(true);  // Move to step 2 (password reset form)
    } else {
      alert("Email does not match any user!");
    }
  };

  // STEP – 2 : Update password
  const handlePasswordUpdate = () => {
    if (newPass.length < 4) {
      alert("Password must be at least 4 characters!");
      return;
    }

    if (newPass !== confirmPass) {
      alert("Passwords do not match!");
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("registeredUser"));

    const updatedUser = {
      ...savedUser,
      password: newPass,
    };

    localStorage.setItem("registeredUser", JSON.stringify(updatedUser));

    alert("Password updated successfully!");
    navigate("/login");
  };

  return (
    <div className="page">
      <h2>Forgot Password</h2>

      {/* STEP 1: Email Input */}
      {!step2 && (
        <>
          <input
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button onClick={handleEmailCheck}>Next</button>
        </>
      )}

      {/* STEP 2: New Password + Confirm Password */}
      {step2 && (
        <>
          <input
            type="password"
            placeholder="Enter new password"
            value={newPass}
            onChange={(e) => setNewPass(e.target.value)}
          />

          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
          />

          <button onClick={handlePasswordUpdate}>Update Password</button>
        </>
      )}
    </div>
  );
}

export default ForgotPassword;
