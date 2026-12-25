import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout";
import Home from "./pages/authentication/home";
import Login from "./pages/authentication/login";
import Register from "./pages/authentication/register_page";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
    </Routes>
  );
}

export default App;
