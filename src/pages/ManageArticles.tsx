import { useState } from "react";
import { Link } from "react-router-dom";

import LoadError from "../components/articles/LoadError";
import { deleteArticle, listArticles, type Article } from "../lib/articles";
import { useLoad } from "../lib/useLoad";
import { usePageTitle } from "../lib/usePageTitle";

function ManageArticles() {
  usePageTitle("Kelola artikel");
  const { state, reload } = useLoad(listArticles);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async ({ id, title }: Article) => {
    if (!window.confirm(`Hapus artikel "${title}"? Artikel yang dihapus tidak bisa dikembalikan.`)) return;
    setError(null);
    try {
      await deleteArticle(id);
      reload();
    } catch (err) {
      console.error(err);
      setError(`Artikel "${title}" gagal dihapus. ${err instanceof Error ? err.message : ""}`);
    }
  };

  return (
    <div className="wrap py-12 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl">Kelola artikel</h1>
        <Link to="/create_article" className="btn btn-primary">Tulis artikel</Link>
      </div>
      {error && <p role="alert" className="mt-6 font-medium text-red-deep">{error}</p>}

      <div className="mt-8">
        {state.status === "loading" && <p className="text-muted">Memuat artikel…</p>}
        {state.status === "error" && <LoadError message="Artikel belum bisa dimuat" onRetry={reload} />}
        {state.status === "ready" && state.data.length === 0 && <p className="text-muted">Belum ada artikel. Mulai dengan menulis yang pertama.</p>}
        {state.status === "ready" && state.data.length > 0 && (
          <ul className="border-t border-line">
            {state.data.map((article) => (
              <li key={article.id} className="flex flex-col gap-4 border-b border-line py-5 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <h2 className="break-words text-xl">{article.title}</h2>
                  <p className="break-words text-muted">{article.description}</p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <Link to={`/show_article/${article.id}`} className="btn btn-quiet px-4">Lihat</Link>
                  <Link to={`/edit_article/${article.id}`} className="btn btn-quiet px-4">Ubah</Link>
                  <button type="button" className="btn btn-danger px-4" onClick={() => handleDelete(article)}>Hapus</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ManageArticles;
