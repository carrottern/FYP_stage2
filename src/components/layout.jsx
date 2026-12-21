import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <header>
        {"InternMatch"}
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        {"copyright © 2027 InternMatch. All rights reserved."}
      </footer>
    </div>
  );
}

export default Layout;