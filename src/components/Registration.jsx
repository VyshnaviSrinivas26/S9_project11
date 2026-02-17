import React, { useState } from "react";

const Registration = () => {
  const [status, setStatus] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [retypePassword, setRetypePassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const btnSubmitClick = () => {
    alert("SUCCESSFULLY SUBMITTED");
  };

  const btnResetClick = () => {
    setUsername("");
    setPassword("");
    setRetypePassword("");
    setPasswordError("");
    setStatus(true);
    alert("SUCCESSFULLY RESET");
  };

  const validateUsername = (value) => {
    if (value.length >= 8) {
      setStatus(false);
    } else {
      setStatus(true);
    }
  };

  const validatePasswordMatch = (pass, rePass) => {
    if (rePass === "") {
      setPasswordError("");
      return;
    }

    if (pass !== rePass) {
      setPasswordError("Passwords do not match");
      setStatus(true);
    } else {
      setPasswordError("");
      if (username.length >= 8) {
        setStatus(false);
      }
    }
  };

  return (
    <div>
      <table border="2">
        <tbody>
          <tr>
            <td>
              <h5>Registration</h5>
            </td>
          </tr>

          <tr>
            <td>
              <input
                type="text"
                placeholder="Enter the user name"
                onChange={(e) => {
                  const val = e.target.value;
                  setUsername(val);
                  validateUsername(val);
                }}
                value={username}
              />
            </td>
          </tr>

          <tr>
            <td>
              <input
                type="password"
                placeholder="Enter the password"
                value={password}
                onChange={(e) => {
                  const val = e.target.value;
                  setPassword(val);
                  validatePasswordMatch(val, retypePassword);
                }}
              />
            </td>
          </tr>

          <tr>
            <td>
              <input
                type="password"
                placeholder="Retype your password"
                value={retypePassword}
                onChange={(e) => {
                  const val = e.target.value;
                  setRetypePassword(val);
                  validatePasswordMatch(password, val);
                }}
              />
              <br />
              <span style={{ color: "red" }}>{passwordError}</span>
            </td>
          </tr>

          <tr>
            <td>
              <input type="text" placeholder="Enter the email id" />
            </td>
          </tr>

          <tr>
            <td>
              <button disabled={status} onClick={btnSubmitClick}>
                Submit
              </button>
              &nbsp;
              <button onClick={btnResetClick}>Reset</button>
            </td>
          </tr>

          <tr>
            <td>
              <h5>
                {username} ::: {status ? "Invalid" : "Valid"}
              </h5>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Registration;