import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";

import LoadError from "../components/articles/LoadError";
import Markdown from "../components/articles/Markdown";
import { getArticle } from "../lib/articles";
import { formatDate } from "../lib/dates";
import { useLoad } from "../lib/useLoad";
import { usePageTitle } from "../lib/usePageTitle";

export default function ShowArticle() {
  const { id = "" } = useParams<{ id: string }>();
  const { state, reload } = useLoad(useCallback(() => getArticle(id), [id]));
  const article = state.status === "ready" ? state.data : null;
  usePageTitle(article?.title ?? "Artikel");

  return (
    <article className="wrap max-w-3xl py-12 sm:py-16">
      <Link to="/articles" className="text-link">Semua artikel</Link>
      <div className="mt-8">
        {state.status === "loading" && <p className="text-muted">Memuat artikel…</p>}
        {state.status === "error" && <LoadError message="Artikel ini belum bisa dimuat" onRetry={reload} />}
        {article && (
          <>
            <h1 className="break-words text-4xl sm:text-5xl">{article.title}</h1>
            <p className="mt-4 break-words text-lg text-muted">{article.description}</p>
            {article.createdAt && (
              <p className="mt-4 border-b border-line pb-6 text-muted">
                Ditulis {formatDate(article.createdAt.toISOString().slice(0, 10))}
                {article.updatedAt && article.updatedAt.toDateString() !== article.createdAt.toDateString() && (
                  <>, diperbarui {formatDate(article.updatedAt.toISOString().slice(0, 10))}</>
                )}
              </p>
            )}
            <div className="mt-8"><Markdown>{article.markdown}</Markdown></div>
          </>
        )}
      </div>
    </article>
  );
}
