import { NavLink, Outlet } from "react-router-dom";

export default function Root() {
  return (
    <>
      <header>
        <nav>
          <NavLink to="/">Home</NavLink> |{" "}
          <NavLink to="/about">About</NavLink> |{" "}
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}
