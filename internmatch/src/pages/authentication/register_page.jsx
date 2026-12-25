import { Link, useSearchParams } from "react-router-dom";
import "./register.css";

function Register() {
  const [searchParams] = useSearchParams();

  const role = searchParams.get("role") || "student";

  const roleDetails = {
    student: {
      title: "Student",
      icon: "👨‍🎓",
      description: "Create your student account and discover internship opportunities."
    },
    hr: {
      title: "Company HR",
      icon: "👩‍💻",
      description: "Create your company account and discover suitable candidates."
    },
    admin: {
      title: "Admin",
      icon: "👨‍🏫",
      description: "Register your administrator account to manage InternMatch."
    }
  };

  const selectedRole = roleDetails[role] || roleDetails.student;

  return (
    <div className="register-page">

      {/* left part */}
      <div className="register-left">

        <h2 className="register-logo">
          Intern<span>Match</span>
        </h2>

        <div className="register-intro">
          <h1>Welcome {selectedRole.title}</h1>

          <p>{selectedRole.description}</p>

          <div className="register-features">
            <p>✦ Create your personalised account</p>
            <p>✦ Access features designed for your role</p>
            <p>✦ Get started with InternMatch</p>
          </div>
        </div>

      </div>

      {/* right part */}
      <div className="register-right">

        <div className="register-card">

          {/* tabs/options */}
          <div className="register-tabs">
            <Link to={`/login?role=${role}`}>Login</Link>
            <button className="active-tab">Register</button>
          </div>

          {/* register */}
          <form className="register-form">

            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />

            {/* student */}
            {role === "student" && (
              <>
                <label>University</label>
                <input
                  type="text"
                  placeholder="Enter your university"
                  required
                />

                <label>Course</label>
                <input
                  type="text"
                  placeholder="Enter your course"
                  required
                />
              </>
            )}

            {/* company hr */}
            {role === "hr" && (
              <>
                <label>Company Name</label>
                <input
                  type="text"
                  placeholder="Enter your company name"
                  required
                />
              </>
            )}

            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              required
            />

            <button type="submit" className="register-button">
              Create Account
            </button>

            <p className="register-login-text">
              Already have an account?{" "}
              <Link to={`/login?role=${role}`}>Login</Link>
            </p>

          </form>

        </div>

      </div>

      {/* role icons */}
      <div className="register-illustration">
        <div className="register-illustration-background"></div>
        <span>{selectedRole.icon}</span>
      </div>

      {/* Background decorations */}
      <div className="register-shape register-shape-top"></div>
      <div className="register-shape register-shape-bottom"></div>

    </div>
  );
}

export default Register;
