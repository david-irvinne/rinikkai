import { useEffect } from "react";

const DEFAULT_TITLE = "Rinikkai UGM | Komunitas Belajar Bahasa Jepang FMIPA UGM";

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Rinikkai UGM` : DEFAULT_TITLE;
  }, [title]);
}
