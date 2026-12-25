import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  return (
    <div className="landing-page">

      {/* background shapes */}
      <div className="shape shape-top"></div>
      <div className="shape shape-bottom"></div>

      {/* logo */}
      <header className="landing-header">
        <h2>
          Intern<span>Match</span>
        </h2>
      </header>

      {/* main */}
      <main className="landing-content">

        <h1>Welcome to InternMatch</h1>

        <p className="landing-description">
          Find internship opportunities that match your
          skills, interests and career goals.
        </p>

        <h3>Login as</h3>

        <div className="role-container">

          {/* student */}
          <Link to="/login?role=student" className="role-card">
            <div className="role-icon">👤</div>
            <h4>Student</h4>
            <p>Find your ideal internship</p>
          </Link>

          {/* company hr */}
          <Link to="/login?role=hr" className="role-card">
            <div className="role-icon">💼</div>
            <h4>Company HR</h4>
            <p>Find suitable candidates</p>
          </Link>

          {/* university admin */}
          <Link to="/login?role=admin" className="role-card">
            <div className="role-icon">🎓</div>
            <h4>University Administrator</h4>
            <p>Monitor student placements</p>
          </Link>

        </div>

      </main>
    </div>
  );
}

export default Home;
