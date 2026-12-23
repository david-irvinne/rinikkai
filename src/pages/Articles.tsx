import { Link } from "react-router-dom";

import LoadError from "../components/articles/LoadError";
import PageHeader from "../components/PageHeader";
import { listArticles } from "../lib/articles";
import { formatDate } from "../lib/dates";
import { useLoad } from "../lib/useLoad";
import { usePageTitle } from "../lib/usePageTitle";

function Articles() {
  usePageTitle("Artikel");
  const { state, reload } = useLoad(listArticles);

  return (
    <>
      <PageHeader title="Artikel" japanese="読み物">
        <p>Catatan dan materi yang ditulis anggota Rinikkai.</p>
      </PageHeader>

      <div className="wrap py-12 sm:py-16">
        {state.status === "loading" && <p className="text-muted">Memuat artikel…</p>}
        {state.status === "error" && <LoadError message="Artikel belum bisa dimuat" onRetry={reload} />}
        {state.status === "ready" && state.data.length === 0 && <p className="text-muted">Belum ada artikel.</p>}
        {state.status === "ready" && state.data.length > 0 && (
          <ul className="max-w-3xl border-t border-line">
            {state.data.map((article) => (
              <li key={article.id} className="border-b border-line">
                <Link to={`/show_article/${article.id}`} className="group block py-7">
                  <h2 className="break-words text-2xl group-hover:underline">{article.title}</h2>
                  {article.createdAt && <p className="mt-1 text-muted">{formatDate(article.createdAt.toISOString().slice(0, 10))}</p>}
                  <p className="mt-2 break-words">{article.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default Articles;
