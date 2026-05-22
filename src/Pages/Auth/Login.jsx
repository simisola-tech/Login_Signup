import React, { useState } from "react";
import { IoMdPerson } from "react-icons/io";
import { RiLockPasswordFill } from "react-icons/ri";
import "../../Styles/Login.css";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const BaseUrl = import.meta.env.VITE_BaseUrl;

  const [loginDetails, setLoginDetails] = useState({
    emailAddress: "",
    password: "",
  });

  const [error, setError] = useState({
    emailAddress: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setLoginDetails((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const emailAddress = loginDetails.emailAddress.trim();
    const password = loginDetails.password.trim();

    const isValidEmail =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(emailAddress);

    let newErrors = {
      emailAddress: "",
      password: "",
    };

    if (emailAddress === "") {
      newErrors.emailAddress = "Please enter your email.";
    } else if (!isValidEmail) {
      newErrors.emailAddress = "Invalid email address.";
    }

    if (password === "") {
      newErrors.password = "Please enter your password.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    setError(newErrors);

    if (newErrors.emailAddress || newErrors.password) {
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(`${BaseUrl}/login`, {
        emailAddress,
        password,
      });
      alert(response.data.message);
      console.log(response.data);
      navigate("/dashboard");
    } catch (error) {
      console.log(error.response?.data);
      setLoading(false);
      alert(error.response?.data?.message);
    }
  };

  return (
    <section className="login_container">
      <form className="login_holder" onSubmit={handleLogin}>
        <div className="Top_text">
          <h2>Bank Login</h2>
          <p>Secure Access to your account</p>
        </div>

        <h3>EMAIL ADDRESS</h3>

        <div className="login_input">
          <IoMdPerson className="input_icon" />

          <input
            type="text"
            name="emailAddress"
            placeholder="Enter your email"
            value={loginDetails.emailAddress}
            onChange={handleChange}
          />
        </div>

        {error.emailAddress && (
          <p className="error_text">{error.emailAddress}</p>
        )}

        <h3>PASSWORD</h3>

        <div className="login_input">
          <RiLockPasswordFill className="input_icon" />

          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            value={loginDetails.password}
            onChange={handleChange}
          />

          {showPassword ? (
            <FaRegEye
              className="eye_icon"
              onClick={() => setShowPassword(false)}
            />
          ) : (
            <FaRegEyeSlash
              className="eye_icon"
              onClick={() => setShowPassword(true)}
            />
          )}
        </div>

        {error.password && <p className="error_text">{error.password}</p>}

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
          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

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