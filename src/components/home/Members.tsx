import { Link } from "react-router-dom";

import MemberGrid from "../MemberGrid";

const Members = () => (
  <section className="wrap py-16 sm:py-24">
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <h2 className="section-title">Kenalan dengan anggota</h2>
      <Link to="/members" className="text-link">Halaman anggota</Link>
    </div>
    <MemberGrid />
  </section>
);

export default Members;
