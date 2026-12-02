import { NavLink } from "react-router-dom";
import { selectReadingListCount } from "../features/readingList/readingListSlice";
import { useAppSelector } from "../store/hooks";

function Header() {
  const count = useAppSelector(selectReadingListCount);

  return (
    <header className="mb-6 -mx-4 flex flex-wrap items-center justify-between gap-4 bg-slate-800 px-4 py-4 text-white sm:-mx-6 sm:px-6">
      <NavLink className="text-xl font-bold sm:text-2xl" to="/">
        <h1>📚 Book Library</h1>
      </NavLink>
      <nav className="flex flex-wrap items-center gap-2">
        <NavLink
          className={({ isActive }) =>
            `rounded-full px-4 py-2 text-sm font-bold text-slate-800 ${
              isActive ? "bg-amber-300 ring-2 ring-white" : "bg-amber-400"
            }`
          }
          to="/reading-list"
        >
          My reading list ({count})
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            `rounded-full border border-amber-300 px-4 py-2 text-sm font-semibold ${
              isActive ? "bg-amber-300 text-slate-900" : "text-amber-100 hover:bg-slate-700"
            }`
          }
          to="/add-book"
        >
          + Add book
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
