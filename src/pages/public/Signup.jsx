import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";
import Input from "../../components/common/Input";
import { getStorageData, setStorageData } from "../../utils/localStorage";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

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
  };

  const validateForm = () => {
    const newErrors = {};

    if (formData.name.trim().length < 2) {
      newErrors.name = "Please enter at least 2 characters for your name.";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters.";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);
    setSuccessMessage("");

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const users = getStorageData("users", []);

    const userAlreadyExists = users.some(
      (user) => user.email.toLowerCase() === formData.email.toLowerCase()
    );

    if (userAlreadyExists) {
      setErrors({
        email: "An account with this email already exists. Please login.",
      });
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
      role: formData.role,
      createdAt: new Date().toISOString(),
    };

    setStorageData("users", [...users, newUser]);

    setSuccessMessage(
      "Account created successfully. Redirecting you to the login page..."
    );

    setTimeout(() => {
      navigate("/login");
    }, 1200);
  };

  return (
    <div className="auth-page">
      <Navbar />

      <main className="auth-main">
        <section className="auth-section" aria-labelledby="signup-heading">
          <div className="auth-container">
            <div className="auth-intro">
              <p className="auth-eyebrow">CREATE YOUR ACCOUNT</p>
              <h1 id="signup-heading">Start using StudyMate</h1>
              <p>
                Choose your role, organize study material, and keep learning
                activities in one place.
              </p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              <Input
                label="Full name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                error={errors.name}
                autoComplete="name"
              />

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

              <div className="form-group">
                <label htmlFor="role">I am joining as</label>

                <select
                  id="role"
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher</option>
                </select>
              </div>

              <Input
                label="Password"
                id="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="At least 6 characters"
                error={errors.password}
                autoComplete="new-password"
              />

              <Input
                label="Confirm password"
                id="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                error={errors.confirmPassword}
                autoComplete="new-password"
              />

              {successMessage && (
                <p className="form-success" role="status">
                  {successMessage}
                </p>
              )}

              <button type="submit" className="btn btn-primary auth-submit">
                Create account
              </button>

              <p className="auth-switch">
                Already have an account? <Link to="/login">Login</Link>
              </p>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Signup;