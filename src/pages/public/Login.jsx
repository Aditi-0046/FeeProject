import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import Input from "../../components/common/Input";
import { getStorageData, setStorageData } from "../../utils/localStorage";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: "",
    }));

    setLoginError("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.includes("@")) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Please enter your password.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);
    setLoginError("");

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const users = getStorageData("users", []);

    const matchedUser = users.find(
      (user) =>
        user.email === formData.email.trim().toLowerCase() &&
        user.password === formData.password
    );

    if (!matchedUser) {
      setLoginError(
        "Email or password is incorrect. Please check your details or create a new account."
      );
      return;
    }

    setStorageData("currentUser", matchedUser);

    if (matchedUser.role === "teacher") {
      navigate("/teacher");
    } else {
      navigate("/student");
    }
  };

  return (
    <div className="auth-page">
      <Navbar />

      <main className="auth-main">
        <section className="auth-section" aria-labelledby="login-heading">
          <div className="auth-container">
            <div className="auth-intro">
              <p className="auth-eyebrow">WELCOME BACK</p>
              <h1 id="login-heading">Login to StudyMate</h1>
              <p>
                Continue managing your topics, study material, quizzes, and
                learning progress.
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              <Input
                label="Email address"
                id="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                error={errors.email}
                autoComplete="email"
              />

              <Input
                label="Password"
                id="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                error={errors.password}
                autoComplete="current-password"
              />

              {loginError && (
                <p className="form-error auth-general-error" role="alert">
                  {loginError}
                </p>
              )}

              <button type="submit" className="btn btn-primary auth-submit">
                Login
              </button>

              <p className="auth-switch">
                New to StudyMate? <Link to="/signup">Create an account</Link>
              </p>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Login;