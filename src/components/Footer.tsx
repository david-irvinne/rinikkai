import { Link } from "react-router-dom";

import { navLinks, site } from "../data/site";

const Footer = () => (
  <footer className="bg-ink pb-[env(safe-area-inset-bottom,0px)] text-white">
    <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1.4fr]">
      <div>
        <p className="font-serif text-4xl font-semibold leading-none">rinikkai</p>
        <p className="mt-3 text-white/80">理学部日本語勉強会</p>
        <p className="mt-5 max-w-sm text-white/80">Komunitas belajar bahasa Jepang FMIPA UGM.</p>
      </div>

      <nav aria-label="Navigasi kaki halaman">
        <h2 className="text-lg">Jelajahi</h2>
        <ul className="mt-3 grid">
          {[...navLinks, { to: "/join", label: "Gabung" }].map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className="inline-block py-1.5 text-white/80 hover:text-white hover:underline">{label}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sm:col-span-2 lg:col-span-1">
        <h2 className="text-lg">Kontak</h2>
        <p className="mt-3 text-white/80">
          Instagram{" "}
          <a href={site.instagram} target="_blank" rel="noreferrer" className="text-white underline underline-offset-4">
            {site.instagramHandle}
          </a>
        </p>
        <address className="mt-4 not-italic text-white/80">
          FMIPA Universitas Gadjah Mada
          <br />
          Sekip Utara, Bulaksumur, Yogyakarta
        </address>
      </div>
    </div>
  </footer>
);

export default Footer;
