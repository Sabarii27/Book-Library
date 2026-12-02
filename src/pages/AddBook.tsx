import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ChangeEvent, FormEvent } from "react";
import { useAppDispatch } from "../store/hooks";
import { STATUSES } from "../data";
import { addCustomBook } from "../features/readingList/readingListSlice";
import type { AddBookErrors, AddBookForm } from "../types";

const initialForm: AddBookForm = {
  title: "",
  author: "",
  year: "",
  totalPages: "",
  pagesRead: "0",
  status: "",
};

function validate(form: AddBookForm): AddBookErrors {
  const errors: AddBookErrors = {};
  const title = form.title.trim();
  const author = form.author.trim();
  const year = Number(form.year);
  const totalPages = Number(form.totalPages);
  const pagesRead = Number(form.pagesRead || 0);
  const currentYear = new Date().getFullYear();

  if (!title) errors.title = "Title is required";
  else if (title.length < 2) errors.title = "Title must be at least 2 characters";

  if (!author) errors.author = "Author is required";
  else if (!/^[\p{L} ]+$/u.test(author)) errors.author = "Use letters and spaces only";

  if (!form.year.trim()) errors.year = "Year is required";
  else if (!Number.isInteger(year) || year < 1000 || year > currentYear) {
    errors.year = `Enter a year from 1000 to ${currentYear}`;
  }

  if (!form.totalPages.trim()) errors.totalPages = "Total pages is required";
  else if (!Number.isInteger(totalPages) || totalPages < 1 || totalPages > 5000) {
    errors.totalPages = "Enter a whole number from 1 to 5000";
  }

  if (!Number.isInteger(pagesRead) || pagesRead < 0 || pagesRead > totalPages) {
    errors.pagesRead = "Pages read must be between 0 and total pages";
  }

  if (!form.status) errors.status = "Choose a reading status";
  return errors;
}

function AddBook() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<AddBookErrors>({});
  const [saving, setSaving] = useState<boolean>(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  function updateTextField(
    field: Exclude<keyof AddBookForm, "status">,
    event: ChangeEvent<HTMLInputElement>
  ): void {
    const { value } = event.currentTarget;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function updateStatus(event: ChangeEvent<HTMLSelectElement>): void {
    const status =
      STATUSES.find((entry) => entry === event.currentTarget.value) || "";
    setForm((current) => ({ ...current, status }));
    setErrors((current) => ({ ...current, status: undefined }));
  }

  function validateField(name: keyof AddBookForm): void {
    const fieldErrors = validate(form);
    setErrors((current) => ({ ...current, [name]: fieldErrors[name] || "" }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const formErrors = validate(form);
    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0 || !form.status) return;

    setSaving(true);
    try {
      const id = `custom-${globalThis.crypto?.randomUUID?.() || Date.now()}`;
      dispatch(addCustomBook({
        book: {
          id,
          title: form.title.trim(),
          author: form.author.trim(),
          year: Number(form.year),
          totalPages: Number(form.totalPages),
          pagesRead: Number(form.pagesRead),
          genre: "My book",
        },
        status: form.status,
      }));
      setErrors({});
      navigate("/reading-list");
    } finally {
      setSaving(false);
    }
  }

  const inputClass = (name: keyof AddBookForm): string =>
    `mt-1 w-full rounded-lg border bg-white px-3 py-2 text-slate-900 outline-none focus:ring-2 ${
      errors[name]
        ? "border-red-500 focus:ring-red-200"
        : "border-slate-300 focus:ring-amber-200"
    }`;

  return (
    <section className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <h2 className="text-2xl font-bold text-slate-900">Add your own book</h2>
      <p className="mt-1 text-sm text-slate-500">Enter the book details to add it to your reading list.</p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="title">Title</label>
          <input className={inputClass("title")} id="title" name="title" value={form.title} onChange={(event) => updateTextField("title", event)} onBlur={() => validateField("title")} aria-invalid={Boolean(errors.title)} />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="author">Author</label>
          <input className={inputClass("author")} id="author" name="author" value={form.author} onChange={(event) => updateTextField("author", event)} onBlur={() => validateField("author")} aria-invalid={Boolean(errors.author)} />
          {errors.author && <p className="mt-1 text-sm text-red-600">{errors.author}</p>}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-slate-700" htmlFor="year">Year</label>
            <input className={inputClass("year")} id="year" name="year" type="number" value={form.year} onChange={(event) => updateTextField("year", event)} onBlur={() => validateField("year")} aria-invalid={Boolean(errors.year)} />
            {errors.year && <p className="mt-1 text-sm text-red-600">{errors.year}</p>}
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-700" htmlFor="totalPages">Total pages</label>
            <input className={inputClass("totalPages")} id="totalPages" name="totalPages" type="number" min="1" max="5000" value={form.totalPages} onChange={(event) => updateTextField("totalPages", event)} onBlur={() => validateField("totalPages")} aria-invalid={Boolean(errors.totalPages)} />
            {errors.totalPages && <p className="mt-1 text-sm text-red-600">{errors.totalPages}</p>}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="pagesRead">Pages read</label>
          <input className={inputClass("pagesRead")} id="pagesRead" name="pagesRead" type="number" min="0" max={form.totalPages || undefined} value={form.pagesRead} onChange={(event) => updateTextField("pagesRead", event)} onBlur={() => validateField("pagesRead")} aria-invalid={Boolean(errors.pagesRead)} />
          {errors.pagesRead && <p className="mt-1 text-sm text-red-600">{errors.pagesRead}</p>}
          {Number(form.totalPages) > 0 && (
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100" aria-label="Reading progress">
              <div className="h-full bg-indigo-600" style={{ width: `${Math.min(100, (Number(form.pagesRead || 0) / Number(form.totalPages)) * 100)}%` }} />
            </div>
          )}
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="status">Status</label>
          <select className={inputClass("status")} id="status" name="status" value={form.status} onChange={updateStatus} onBlur={() => validateField("status")} aria-invalid={Boolean(errors.status)}>
            <option value="">Select a status</option>
            {STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
          {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
        </div>

        <button className="w-full rounded-lg bg-slate-800 px-5 py-3 font-bold text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto" type="submit" disabled={saving}>
          {saving ? "Saving…" : "Add to reading list"}
        </button>
      </form>
    </section>
  );
}

export default AddBook;
