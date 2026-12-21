import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>InternMatch</h1>
      <p>Welcome to InternMatch.</p>

      <Link to="/login">Login</Link>
    </div>
  );
}

export default Home;