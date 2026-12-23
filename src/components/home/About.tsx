import { Link } from "react-router-dom";

import groupPhoto from "../../assets/img/jlpt-2025-07.webp";

const activities = [
  { kanji: "食", color: "bg-pink", name: "Kaishoku", text: "Makan siang di Kantin Biogeo sambil mengobrol dan latihan percakapan." },
  { kanji: "勉", color: "bg-blue text-white", name: "Benkyoukai", text: "Belajar bareng, berbagi materi, dan membahas soal menjelang JLPT." },
  { kanji: "遊", color: "bg-yellow", name: "Karuta dan J‑Pop culture", text: "Main karuta, lalu mengobrol soal anime, manga, film, dan musik." },
  { kanji: "試", color: "bg-red-deep text-white", name: "JLPT bersama", text: "Berangkat tes bareng, lalu merayakan kelulusannya bareng juga." },
];

const About = () => (
  <section className="wrap grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16">
    <img
      src={groupPhoto}
      alt="Lima anggota memegang bendera Rinikkai seusai JLPT Juli 2025"
      width={1200}
      height={900}
      className="w-full rounded-2xl object-cover"
    />
    <div>
      <h2 className="section-title">Yang kami lakukan</h2>
      <ul className="mt-7 grid gap-6">
        {activities.map(({ kanji, color, name, text }) => (
          <li key={kanji} className="flex gap-4">
            <span className={`grid size-14 shrink-0 place-items-center rounded-full font-serif text-2xl font-bold ${color}`} lang="ja" aria-hidden>
              {kanji}
            </span>
            <div>
              <h3 className="text-xl">{name}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <Link to="/about" className="text-link mt-8 inline-block">Arti nama Rinikkai</Link>
    </div>
  </section>
);

export default About;
