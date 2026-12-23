import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import type { ArticleInput } from "../../lib/articles";
import Markdown from "./Markdown";

interface ArticleFormProps {
  initial: ArticleInput;
  submitLabel: string;
  onSubmit: (values: ArticleInput) => Promise<unknown>;
}

const ArticleForm = ({ initial, submitLabel, onSubmit }: ArticleFormProps) => {
  const [values, setValues] = useState({
    title: initial.title,
    description: initial.description,
    markdown: initial.markdown,
    author: initial.author ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const bind = (name: keyof typeof values) => ({
    id: name,
    name,
    value: values[name],
    className: "field mt-2",
    onChange: (e: { target: { value: string } }) => setValues((prev) => ({ ...prev, [name]: e.target.value })),
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit(values);
      navigate("/manage_articles");
    } catch (err) {
      console.error(err);
      setError(`Artikel belum tersimpan. ${err instanceof Error ? err.message : ""}`);
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div>
        <label htmlFor="title" className="font-medium">Judul</label>
        <input {...bind("title")} required />
      </div>
      <div>
        <label htmlFor="author" className="font-medium">Penulis</label>
        <input {...bind("author")} required />
      </div>
      <div>
        <label htmlFor="description" className="font-medium">Deskripsi singkat</label>
        <textarea {...bind("description")} rows={3} required />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="markdown" className="font-medium">Isi (Markdown)</label>
          <textarea {...bind("markdown")} rows={18} required />
        </div>
        <div className="min-w-0">
          <p className="font-medium">Pratinjau</p>
          <div className="mt-2 min-h-40 rounded-lg border border-line p-4">
            {values.markdown ? <Markdown>{values.markdown}</Markdown> : <p className="text-muted">Tulisanmu akan tampil di sini.</p>}
          </div>
        </div>
      </div>

      {error && <p role="alert" className="font-medium text-red-deep">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Menyimpan…" : submitLabel}</button>
        <button type="button" className="btn btn-quiet" onClick={() => navigate(-1)}>Batal</button>
      </div>
    </form>
  );
};

export default ArticleForm;
