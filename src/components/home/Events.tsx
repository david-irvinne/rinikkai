import { Link } from "react-router-dom";

import { events } from "../../data/events";
import { formatDate } from "../../lib/dates";
import EventMedia from "../EventMedia";

const Events = () => {
  const [latest, ...others] = events;

  return (
    <section className="bg-wash py-16 sm:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 className="section-title">Kegiatan terbaru</h2>
          <Link to="/events" className="text-link">Semua kegiatan</Link>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
          <Link to={`/events#${latest.slug}`} className="group block">
            <EventMedia event={latest} className="aspect-[4/3]" />
            <h3 className="mt-4 text-2xl group-hover:underline">{latest.title}</h3>
            <p className="mt-1 text-muted">{formatDate(latest.date)}</p>
          </Link>

          <ul className="grid content-between gap-6">
            {others.slice(0, 3).map((event) => (
              <li key={event.slug}>
                <Link to={`/events#${event.slug}`} className="group grid grid-cols-[8.5rem_1fr] items-center gap-4 sm:grid-cols-[12rem_1fr] sm:gap-5">
                  <EventMedia event={event} className="aspect-[4/3]" />
                  <div>
                    <h3 className="text-lg group-hover:underline sm:text-xl">{event.title}</h3>
                    <p className="mt-1 text-muted">{formatDate(event.date)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Events;
