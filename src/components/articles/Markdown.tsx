import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const Markdown = ({ children }: { children: string }) => (
  <div className="prose max-w-none break-words prose-headings:font-serif prose-a:text-blue-deep prose-img:rounded-xl">
    <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
  </div>
);

export default Markdown;
