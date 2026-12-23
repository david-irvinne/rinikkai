import JoinBand from "../components/JoinBand";
import MemberGrid from "../components/MemberGrid";
import PageHeader from "../components/PageHeader";
import { usePageTitle } from "../lib/usePageTitle";

const Members = () => {
  usePageTitle("Anggota");
  return (
    <>
      <PageHeader title="Anggota" japanese="仲間たち">
        <p>Dari ilmu komputer, fisika, sampai psikologi. Jurusannya beda, belajarnya bareng.</p>
      </PageHeader>
      <div className="wrap py-14 sm:py-20">
        <h2 className="sr-only">Daftar anggota</h2>
        <MemberGrid />
      </div>
      <JoinBand />
    </>
  );
};

export default Members;
