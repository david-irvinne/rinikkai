import { Link } from "react-router-dom";

import EventMedia from "../components/EventMedia";
import JoinBand from "../components/JoinBand";
import PageHeader from "../components/PageHeader";
import { events } from "../data/events";
import { site } from "../data/site";
import { formatDate } from "../lib/dates";
import { usePageTitle } from "../lib/usePageTitle";
import { useUpcomingJlpt } from "../lib/useUpcomingJlpt";

const years = [...new Set(events.map((event) => event.date.slice(0, 4)))];

const Events = () => {
  usePageTitle("Kegiatan");
  const [next] = useUpcomingJlpt();

  return (
    <>
      <PageHeader title="Kegiatan" japanese="会食と勉強">
        <p>
          Kaishoku, belajar bareng, dan JLPT bersama. Pengumuman kegiatan baru ada di Instagram{" "}
          <a href={site.instagram} target="_blank" rel="noreferrer" className="text-link">{site.instagramHandle}</a>.
        </p>
      </PageHeader>

      <div className="wrap py-12 sm:py-16">
        <Link to="/jlpt" className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 rounded-2xl bg-blue-deep px-6 py-5 text-white hover:bg-ink">
          <span>
            <span className="block font-serif text-xl font-bold">JLPT berikutnya</span>
            <span className="text-white/85">{formatDate(next.iso, true)}</span>
          </span>
          <span className="text-lg font-medium">{next.daysLeft === 0 ? "Hari ini" : `${next.daysLeft} hari lagi`}</span>
        </Link>

        {years.map((year) => (
          <section key={year} className="mt-14 grid gap-x-10 gap-y-6 lg:grid-cols-[8rem_1fr]">
            <h2 className="text-4xl text-blue lg:sticky lg:top-24 lg:self-start">{year}</h2>
            <ol className="grid gap-12">
              {events.filter((event) => event.date.startsWith(year)).map((event) => (
                <li key={event.slug} id={event.slug} className="grid gap-5 sm:grid-cols-[minmax(0,22rem)_1fr] sm:gap-8">
                  <EventMedia event={event} className="aspect-[4/3]" />
                  <div className="self-center">
                    <h3 className="text-2xl">{event.title}</h3>
                    <p className="mt-2 font-medium">
                      <time dateTime={event.date}>{formatDate(event.date, true)}</time>
                      {event.time && <>, {event.time}</>}
                      {event.place && <span className="block font-normal text-muted">{event.place}</span>}
                    </p>
                    <p className="mt-3 max-w-prose text-muted">{event.description}</p>
                    {event.instagram && (
                      <a href={event.instagram} target="_blank" rel="noreferrer" className="text-link mt-3 inline-block" aria-label={`Lihat ${event.title} di Instagram`}>
                        Lihat di Instagram
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <JoinBand />
    </>
  );
};

export default Events;
