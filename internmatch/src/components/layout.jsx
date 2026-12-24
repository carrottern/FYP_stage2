import { Outlet } from "react-router-dom";

function Layout() {
    return (
        <div>
            <header>
                <h2>InternMatch</h2>
            </header>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;