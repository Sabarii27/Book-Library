import { NavLink } from "react-router-dom";
import "./Header.css";

function Header({ readingListCount }) {
  return (
    <header className="header">
      <NavLink className="header-title" to="/">
        <h1>📚 Book Library</h1>
      </NavLink>
      <nav>
        <NavLink
          className={({ isActive }) =>
            isActive ? "badge badge-active" : "badge"
          }
          to="/reading-list"
        >
          My reading list ({readingListCount})
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
