import ArticleForm from "../components/articles/ArticleForm";
import { createArticle } from "../lib/articles";
import { usePageTitle } from "../lib/usePageTitle";

const emptyArticle = { title: "", description: "", markdown: "", author: "" };

function CreateArticle() {
  usePageTitle("Tulis artikel");
  return (
    <div className="wrap py-12 sm:py-16">
      <h1 className="mb-8 text-4xl">Tulis artikel</h1>
      <ArticleForm initial={emptyArticle} submitLabel="Terbitkan" onSubmit={createArticle} />
    </div>
  );
}

export default CreateArticle;
