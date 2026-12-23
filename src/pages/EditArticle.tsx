import { useCallback } from "react";
import { useParams } from "react-router-dom";

import ArticleForm from "../components/articles/ArticleForm";
import LoadError from "../components/articles/LoadError";
import { getRawArticle, updateArticle } from "../lib/articles";
import { useLoad } from "../lib/useLoad";
import { usePageTitle } from "../lib/usePageTitle";

function EditArticle() {
  usePageTitle("Ubah artikel");
  const { id = "" } = useParams<{ id: string }>();
  const { state, reload } = useLoad(useCallback(() => getRawArticle(id), [id]));

  return (
    <div className="wrap py-12 sm:py-16">
      <h1 className="mb-8 text-4xl">Ubah artikel</h1>
      {state.status === "loading" && <p className="text-muted">Memuat artikel…</p>}
      {state.status === "error" && <LoadError message="Artikel ini belum bisa dimuat" onRetry={reload} />}
      {state.status === "ready" && (
        <ArticleForm
          key={id}
          initial={state.data}
          submitLabel="Simpan perubahan"
          // Kirim dokumen utuh, karena backend menerima bentuk yang sama dengan yang dikirimkannya.
          onSubmit={(values) => updateArticle(id, { ...state.data, ...values })}
        />
      )}
    </div>
  );
}

export default EditArticle;
