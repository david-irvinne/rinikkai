import { Link } from "react-router-dom";

const JoinBand = () => (
  <section className="bg-yellow">
    <div className="wrap flex flex-col items-start justify-between gap-7 py-14 md:flex-row md:items-center">
      <div>
        <h2 className="section-title" lang="ja">新メンバー募集中！</h2>
        <p className="mt-2 max-w-xl text-lg">Rinikkai sedang membuka pendaftaran anggota baru, dari yang baru mulai sampai yang mengejar N1.</p>
      </div>
      <Link to="/join" className="btn btn-primary shrink-0">Cara bergabung</Link>
    </div>
  </section>
);

export default JoinBand;
