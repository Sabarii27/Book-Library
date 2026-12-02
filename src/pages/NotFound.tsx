import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="rounded-xl bg-white px-5 py-16 text-center shadow-sm">
      <h2 className="text-5xl font-bold text-slate-900">404</h2>
      <p className="mt-2 text-slate-600">Page not found</p>
      <Link className="mt-5 inline-block rounded-lg bg-amber-400 px-5 py-3 font-bold text-slate-900 hover:bg-amber-300" to="/">Back to library</Link>
    </section>
  );
}

export default NotFound;
