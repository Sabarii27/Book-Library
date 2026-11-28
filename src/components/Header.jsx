import { NavLink } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";
import "./Header.css";

function Header() {
  const { count } = useReadingList();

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
          My reading list ({count})
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
