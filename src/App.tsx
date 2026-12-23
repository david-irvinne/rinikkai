import { Analytics } from "@vercel/analytics/react";
import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Events from "./pages/Events";
import Home from "./pages/Home";
import Jlpt from "./pages/Jlpt";
import Join from "./pages/Join";
import Members from "./pages/Members";
import NotFound from "./pages/NotFound";

// Halaman artikel membawa perender Markdown, jadi dimuat terpisah.
const Articles = lazy(() => import("./pages/Articles"));
const ShowArticle = lazy(() => import("./pages/ShowArticle"));
const ManageArticles = lazy(() => import("./pages/ManageArticles"));
const CreateArticle = lazy(() => import("./pages/CreateArticle"));
const EditArticle = lazy(() => import("./pages/EditArticle"));

/** Mulai dari atas saat pindah halaman, atau dari elemen yang dituju kalau ada #hash. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#konten"
        className="sr-only z-30 rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Langsung ke konten
      </a>
      <ScrollManager />
      <Navbar />

      <main id="konten" className="grow">
        <Suspense fallback={<p className="wrap py-24 text-muted">Memuat halaman…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/jlpt" element={<Jlpt />} />
            <Route path="/members" element={<Members />} />
            <Route path="/about" element={<About />} />
            <Route path="/join" element={<Join />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/show_article/:id" element={<ShowArticle />} />
            <Route path="/manage_articles" element={<ManageArticles />} />
            <Route path="/create_article" element={<CreateArticle />} />
            <Route path="/edit_article/:id" element={<EditArticle />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
