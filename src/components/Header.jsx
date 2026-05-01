import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar sticky-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center" to="/">
          <span className="logo-icon me-2">🌍</span>
          <span className="logo-text">
            TRIP<strong>STACK</strong>
          </span>
        </NavLink>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto text-center">
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/destinations">
                Destinazioni
              </NavLink>
            </li>
            <li className="nav-item">
              <a
                className="nav-link px-3 btn-login-link"
                href="http://localhost:8000/login"
              >
                Area Admin
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
