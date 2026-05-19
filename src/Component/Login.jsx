import React, { useState } from "react";
import { IoMdPerson } from "react-icons/io";
import { RiLockPasswordFill } from "react-icons/ri";
import "../Styles/Login.css";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const [loginDetails, setLoginDetails] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginDetails({
      ...loginDetails,
      [e.target.name]: e.target.value,
    });

    setError({
      ...error,
      [e.target.name]: "",
    });
  };
  const handleLogin = (e) => {
    e.preventDefault();

    const email = loginDetails.email.trim();
    const password = loginDetails.password.trim();

    if (email === "") {
      setError({ ...error, email: "Please enter your email." });
      return;
    }

    const isValidEmail =
      email.includes("@") && email.includes(".") && email.includes("com");

    if (!isValidEmail) {
      setError({ ...error, email: "Invalid email address." });
      return;
    } else if (password === "") {
      setError({ ...error, password: "Please enter your password." });
      return;
    } else {
      toast.success("Login successful!");
    }
  };

  return (
    <section className="login_container">
      <form className="login_holder" onClick={handleLogin}>
        <div className="Top_text">
          <h2>Bank Login</h2>
          <p>Secure Access to your account</p>
        </div>

        <h3>EMAIL ADDRESS</h3>
        <div className="login_input">
          <IoMdPerson className="input_icon" />
          <input
            type="text"
            className="input"
            name="email"
            placeholder="Enter your email"
            value={loginDetails.email}
            onChange={handleChange}
          />
        </div>
        {error.email && <p className="error_text">{error.email}</p>}

        <h3>PASSWORD</h3>
        <div className="login_input">
          <RiLockPasswordFill className="input_icon" />
          <input
            type={showPassword ? "text" : "password"}
            className="input"
            name="password"
            placeholder="Enter your password"
            value={loginDetails.password}
            onChange={handleChange}
          />
          {showPassword ? (
            <FaRegEye
              className="eye_icon"
              onClick={() => setShowPassword(!showPassword)}
            />
          ) : (
            <FaRegEyeSlash
              className="eye_icon"
              onClick={() => setShowPassword(!showPassword)}
            />
          )}
        </div>

        {error.password && (
          <p
            className="error_text"
            style={{
              color: "red",
              fontSize: "14px",
            }}
          >
            {error.password}
          </p>
        )}

        <div className="rememberMe">
          <div className="checkbox">
            <input type="checkbox" />
            <p>Remember me</p>
          </div>
          <div className="forget">
            <p>Forget Password?</p>
          </div>
        </div>

        <div className="btnholder">
          <button type="submit">Login</button>

          <p>
            Don't have an account?
            <Link to="/signup" style={{ textDecoration: "none" }}>
              <span> Sign Up here</span>
            </Link>
          </p>
        </div>
      </form>
    </section>
  );
};

export default Login;
