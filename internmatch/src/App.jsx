import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout";

import Home from "./pages/home";
import Login from "./pages/login";
import StudentDashboard from "./pages/stu_dashboard";
import HRDashboard from "./pages/HR_dashboard";
import AdminDashboard from "./pages/admin_dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />

        {"Student"}
        <Route
          path="student/dashboard"
          element={<StudentDashboard />}
        />

        {"Company HR"}
        <Route
          path="hr/dashboard"
          element={<HRDashboard />}
        />

        {"University Admin"}
        <Route
          path="admin/dashboard"
          element={<AdminDashboard />}
        />
      </Route>
    </Routes>
  );
}

export default App;