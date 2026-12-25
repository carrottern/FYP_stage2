import { useSearchParams, Link } from "react-router-dom";
import "./login.css";

function Login() {
  const [searchParams] = useSearchParams();

  const role = searchParams.get("role") || "student";

  const roleDetails = {
    student: {
      title: "Student",
      icon: "👨‍🎓",
      description: "Discover internship opportunities that match your skills and career goals."
    },
    hr: {
      title: "Company HR",
      icon: "👩‍💻",
      description: "Find talented students who match your company's internship requirements."
    },
    admin: {
      title: "Admin",
      icon: "👨‍🏫",
      description: "Manage companies, monitor applications and track student placements."
    }
  };

  const selectedRole = roleDetails[role] || roleDetails.student;

  return (
    <div className="login-page">

      {/* left part */}
      <div className="login-left">

        <h2 className="login-logo">
          Intern<span>Match</span>
        </h2>

        <div className="login-intro">
          <h1>Welcome {selectedRole.title}</h1>

          <p>{selectedRole.description}</p>

          <div className="login-features">
            <p>✦ Get personalised internship recommendations</p>
            <p>✦ Discover opportunities suited to your skills</p>
            <p>✦ Track your progress with ease</p>
          </div>
        </div>

      </div>

      {/* right part */}
      <div className="login-right">

        <div className="login-card">

          {/* options */}
          <div className="login-tabs">
            <button className="active-tab">Login</button>
            <Link to={`/register?role=${role}`}>Register</Link>
          </div>

          {/* login */}
          <form className="login-form">

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
            />

            <div className="forgot-password">
              <a href="#forgot-password">Forgot password?</a>
            </div>

            <button type="submit" className="login-button">
              Login
            </button>

            <div className="login-divider">
              <span>Or login with</span>
            </div>

            <button type="button" className="social-button">
              G &nbsp; Continue with Google
            </button>

            <button type="button" className="social-button">
              f &nbsp; Continue with Facebook
            </button>

            <p className="register-text">
              Don't have an account?{" "}
              <Link to={`/register?role=${role}`}>Register</Link>
            </p>

          </form>

        </div>

      </div>

      {/* role icons */}
      <div className="role-illustration">
        <div className="illustration-background"></div>
        <span>{selectedRole.icon}</span>
      </div>

      {/* background */}
      <div className="login-shape login-shape-top"></div>
      <div className="login-shape login-shape-bottom"></div>

    </div>
  );
}

export default Login;
