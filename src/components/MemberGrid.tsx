import { Link } from "react-router-dom";

import { members } from "../data/members";

const MemberGrid = () => (
  <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
    {members.map(({ name, major, photo }) => (
      <li key={name}>
        <img src={photo} alt={`Foto ${name}`} loading="lazy" className="aspect-[3/4] w-full rounded-xl bg-wash object-cover object-top" />
        <h3 className="mt-3 text-lg">{name}</h3>
        <p className="text-muted">{major}</p>
      </li>
    ))}
    <li>
      <Link to="/join" className="group block">
        <span className="grid aspect-[3/4] w-full place-items-center rounded-xl border-2 border-dashed border-blue bg-wash">
          <span className="vertical-jp text-3xl text-blue-deep sm:text-4xl" lang="ja">次は君だ</span>
        </span>
        <span className="mt-3 block font-serif text-lg font-bold leading-tight group-hover:underline">Berikutnya kamu?</span>
        <span className="text-muted">Lihat cara bergabung</span>
      </Link>
    </li>
  </ul>
);

export default MemberGrid;
