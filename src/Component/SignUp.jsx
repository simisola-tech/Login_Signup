import { IoMdPerson } from "react-icons/io";
import { RiLockPasswordFill } from "react-icons/ri";
import "../Styles/SignUp.css";
import { useNavigate, Link } from "react-router-dom";
import { FaRegEye } from "react-icons/fa6";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { FaRegEyeSlash } from "react-icons/fa";

const SignUp = () => {
  const [userDetails, setUserDetails] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setUserDetails({
      ...userDetails,
      [e.target.name]: e.target.value,
    });

    setError({
      ...error,
      [e.target.name]: "",
    });
  };

  const nav = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (userDetails.fullName.trim() === "") {
      setError({ ...error, fullName: "Please enter your full name." });
      return;
    }

    if (userDetails.email.trim() === "") {
      setError({ ...error, email: "Please enter your email address." });
      return;
    }

    const email = userDetails.email.trim();

    const isValidEmail =
      email.includes("@") && email.includes(".") && email.includes("com");

    if (!isValidEmail) {
      setError({ ...error, email: "Please enter a valid email address." });
      return;
    }

    if (userDetails.password.trim() === "") {
      setError({ ...error, password: "Please enter a password." });
      return;
    }

    const password = userDetails.password;
    const UpperCase = password !== password.toLowerCase();
    const LowerCase = password !== password.toUpperCase();

    if (password.length < 8) {
      setError({
        ...error,
        password: "Password must be at least 8 characters.",
      });
      return;
    }

    if (!UpperCase) {
      setError({
        ...error,
        password: "Password must contain an uppercase letter.",
      });
      return;
    }

    if (!LowerCase) {
      setError({
        ...error,
        password: "Password must contain a lowercase letter.",
      });
      return;
    }

    if (userDetails.confirmPassword.trim() === "") {
      setError({ ...error, confirmPassword: "Please confirm your password." });
      return;
    }

    if (userDetails.password !== userDetails.confirmPassword) {
      setError({ ...error, confirmPassword: "Passwords do not match." });
      return;
    } else {
      toast.success("Account created successfully!");
      setTimeout(() => {
        nav("/login");
      }, 2000);
    }
  };

  return (
    <section className="signup_container">
      <form className="signup_holder" onSubmit={handleSubmit}>
        <div className="Top_text">
          <h1>Create Your Account</h1>
          <p>Join our bank and manage your finances</p>
        </div>

        <h3>FULL NAME</h3>
        <div className="Signup_input">
          <IoMdPerson className="input_icon" />

          <input
            type="text"
            name="fullName"
            placeholder="Enter FullName"
            value={userDetails.fullName}
            onChange={handleChange}
          />
        </div>
        {error.fullName && (
          <p
            style={{
              color: "red",
              fontSize: "14px",
            }}
          >
            {error.fullName}
          </p>
        )}

        <h3>EMAIL ADDRESS</h3>
        <div className="Signup_input">
          <IoMdPerson className="input_icon" />

          <input
            type="text"
            name="email"
            placeholder="Enter Email"
            value={userDetails.email}
            onChange={handleChange}
          />
        </div>
        {error.email && (
          <p
            style={{
              color: "red",
              fontSize: "14px",
            }}
          >
            {error.email}
          </p>
        )}

        <h3>PASSWORD</h3>
        <div className="Signup_input">
          <RiLockPasswordFill className="input_icon" />
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter password"
            value={userDetails.password}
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
            style={{
              color: "red",
              fontSize: "14px",
            }}
          >
            {error.password}
          </p>
        )}

        <h3>CONFIRM PASSWORD</h3>
        <div className="Signup_input">
          <RiLockPasswordFill className="input_icon" />

          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm your password"
            value={userDetails.confirmPassword}
            onChange={handleChange}
          />

          {showConfirmPassword ? (
            <FaRegEye
              className="eye_icon"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            />
          ) : (
            <FaRegEyeSlash
              className="eye_icon"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            />
          )}
        </div>

        {error.confirmPassword && (
          <p
            style={{
              color: "red",
              fontSize: "14px",
            }}
          >
            {error.confirmPassword}
          </p>
        )}

        <div className="checkBox">
          <input type="checkbox" />

          <h4>
            I AGREE TO THE{" "}
            <span className="checkbox_span">TERMS AND CONDITION</span>
          </h4>
        </div>

        <div className="btnholder">
          <button className="login_btn" type="submit">
            Create Account
          </button>

          <p>
            Already have an account?
            <Link to="/login" style={{ textDecoration: "none" }}>
              <span> Login here</span>
            </Link>
          </p>
        </div>
      </form>
      <ToastContainer />
    </section>
  );
};

export default SignUp;
