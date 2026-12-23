import type { RinikkaiEvent } from "../data/events";

const EventMedia = ({ event, className = "" }: { event: RinikkaiEvent; className?: string }) => (
  <div className={`relative overflow-hidden rounded-xl bg-wash ${className}`}>
    {event.image ? (
      <img
        src={event.image.src}
        alt={event.image.alt}
        width={event.image.width}
        height={event.image.height}
        loading="lazy"
        className="size-full object-cover"
      />
    ) : (
      <div className="grid size-full place-items-center" aria-hidden>
        <div className="kanji-wall" />
        <span className="vertical-jp relative bg-wash px-3 py-4 text-3xl leading-tight" lang="ja">{event.word}</span>
      </div>
    )}
  </div>
);

export default EventMedia;
