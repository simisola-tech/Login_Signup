import { IoMdPerson } from "react-icons/io";
import { RiLockPasswordFill } from "react-icons/ri";
import "../../Styles/SignUp.css";
import { useNavigate, Link } from "react-router-dom";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";

const SignUp = () => {
  const navigate = useNavigate();
  const BaseUrl = import.meta.env.VITE_BaseUrl;
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [loading, setLoading] = useState(false);

  const [userDetails, setUserDetails] = useState({
    fullName: "",
    emailAddress: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState({
    fullName: "",
    emailAddress: "",
    password: "",
    confirmPassword: "",
  });

  const [rules, setRules] = useState({
    length: false,
    upper: false,
    lower: false,
    number: false,
    special: false,
  });

  const EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUserDetails((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "fullName") {
      setError((prev) => ({
        ...prev,
        fullName: value.trim() === "" ? "Full name is required" : "",
      }));
    }

    if (name === "emailAddress") {
      setError((prev) => ({
        ...prev,
        emailAddress:
          value.trim() === ""
            ? "Email is required"
            : !EmailRegex.test(value)
              ? "Enter a valid email"
              : "",
      }));
    }

    if (name === "password") {
      const r = {
        length: value.length >= 8,
        upper: /[A-Z]/.test(value),
        lower: /[a-z]/.test(value),
        number: /\d/.test(value),
        special: /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value),
      };

      setRules(r);

      const valid = r.length && r.upper && r.lower && r.number && r.special;

      setError((prev) => ({
        ...prev,
        password:
          value.trim() === ""
            ? "Password is required"
            : !valid
              ? "Password does not meet requirements"
              : "",
      }));
    }

    if (name === "confirmPassword") {
      setError((prev) => ({
        ...prev,
        confirmPassword:
          value !== userDetails.password ? "Passwords do not match" : "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !error.err &&
      userDetails.fullName &&
      userDetails.emailAddress &&
      userDetails.password &&
      userDetails.confirmPassword
    ) {
      try {
        setLoading(true);
        const response = await axios.post(`${BaseUrl}/register`, userDetails);
        alert("Signup Successful! You can now log in.");
        setUserDetails({
          fullName: "",
          emailAddress: "",
          password: "",
          confirmPassword: "",
        });

      } catch (error) {
        setLoading(false);
      }
    }else{
      alert("Please fix the errors in the form before submitting.")
    }

    const valid =
      userDetails.fullName.trim() !== "" &&
      EmailRegex.test(userDetails.emailAddress) &&
      rules.length &&
      rules.upper &&
      rules.lower &&
      rules.number &&
      rules.special &&
      userDetails.password === userDetails.confirmPassword;

    if (valid) {
      navigate("/");
    } else {
      setError({
        fullName:
          userDetails.fullName.trim() === "" ? "Full name is required" : "",
        email:
          userDetails.emailAddress.trim() === ""
            ? "Email is required"
            : !EmailRegex.test(userDetails.emailAddress)
              ? "Enter a valid email"
              : "",
        password:
          userDetails.password.trim() === ""
            ? "Password is required"
            : "Password does not meet requirements",
        confirmPassword:
          userDetails.password !== userDetails.confirmPassword
            ? "Passwords do not match"
            : "",
      });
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
        <p style={{ color: "red" }}>{error.fullName}</p>

        <h3>EMAIL ADDRESS</h3>
        <div className="Signup_input">
          <IoMdPerson className="input_icon" />
          <input
            type="text"
            name="emailAddress"
            placeholder="Enter Email"
            value={userDetails.emailAddress}
            onChange={handleChange}
          />
        </div>
        <p style={{ color: "red" }}>{error.email}</p>

        <h3>PASSWORD</h3>
        <div className="Signup_input">
          <RiLockPasswordFill className="input_icon" />
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter password"
            value={userDetails.password}
            onChange={handleChange}
            onFocus={() => setShowRules(true)}
            onBlur={() => setShowRules(false)}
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

        <p style={{ color: "red" }}>{error.password}</p>

        {showRules && (
          <div>
            <p style={{ color: rules.length ? "green" : "red" }}>
              ✔ 8+ characters
            </p>
            <p style={{ color: rules.upper ? "green" : "red" }}>✔ Uppercase</p>
            <p style={{ color: rules.lower ? "green" : "red" }}>✔ Lowercase</p>
            <p style={{ color: rules.number ? "green" : "red" }}>✔ Number</p>
            <p style={{ color: rules.special ? "green" : "red" }}>
              ✔ Special character
            </p>
          </div>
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
              onClick={() => setShowConfirmPassword(false)}
            />
          ) : (
            <FaRegEyeSlash
              className="eye_icon"
              onClick={() => setShowConfirmPassword(true)}
            />
          )}
        </div>

        <p style={{ color: "red" }}>{error.confirmPassword}</p>

        <button className="login_btn" type="submit">
          Create Account
        </button>

        <p>
          Already have an account?{" "}
          <Link to="/" style={{ textDecoration: "none" }}>
            <span>Login here</span>
          </Link>
        </p>
      </form>
    </section>
  );
};

export default SignUp;
