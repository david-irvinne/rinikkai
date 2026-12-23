import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  /** Kalimat atau kata Jepang yang ditulis vertikal, seperti di poster Rinikkai. */
  japanese?: string;
  children?: ReactNode;
}

const PageHeader = ({ title, japanese, children }: PageHeaderProps) => (
  <header className="relative overflow-hidden border-b border-line">
    <div className="kanji-wall kanji-wall-header" aria-hidden />
    <div className="wrap relative flex items-center justify-between gap-6 py-12 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="page-title">{title}</h1>
        {children && <div className="mt-5 text-lg text-muted">{children}</div>}
      </div>
      {japanese && (
        <p className="vertical-jp hidden shrink-0 bg-white px-3 py-5 text-4xl leading-tight sm:block" lang="ja">
          {japanese}
        </p>
      )}
    </div>
  </header>
);

export default PageHeader;
