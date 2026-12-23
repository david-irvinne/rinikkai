import { formatDate } from "../../lib/dates";
import { useUpcomingJlpt } from "../../lib/useUpcomingJlpt";

/** Hitung mundur JLPT dengan tata letak poster 「JLPTまで後○日」 milik Rinikkai. */
const Countdown = () => {
  const [{ iso, daysLeft }] = useUpcomingJlpt();
  const date = formatDate(iso, true);
  const isToday = daysLeft === 0;

  return (
    <div className="w-full rounded-2xl border border-line bg-white p-6 shadow-[0_18px_50px_-24px_rgb(35_42_59/0.45)] sm:p-8">
      <p className="sr-only">
        {isToday ? `JLPT berlangsung hari ini, ${date}.` : `${daysLeft} hari lagi menuju JLPT, ${date}.`}
      </p>

      <div aria-hidden>
        <p className="text-2xl font-bold sm:text-3xl" lang="ja">{isToday ? "JLPT当日" : "JLPTまで"}</p>
        {isToday ? (
          <p className="my-6 text-center text-7xl font-bold leading-none sm:text-8xl" lang="ja">本日</p>
        ) : (
          <p className="my-5 flex items-end justify-between gap-3 font-medium leading-none" lang="ja">
            <ruby className="text-4xl sm:text-5xl">後<rt className="text-xs">あと</rt></ruby>
            <span className="text-[clamp(4.5rem,22vw,7rem)] font-bold leading-[0.8] tracking-tight tabular-nums text-red-deep">
              {daysLeft}
            </span>
            <ruby className="text-4xl sm:text-5xl">日<rt className="text-xs">にち</rt></ruby>
          </p>
        )}
        <p className="text-sm sm:text-base" lang="ja">
          {isToday ? "落ち着いて、頑張ってください！" : "Rinikkaiの皆さん、お互い頑張りましょう！"}
        </p>
        <p className="mt-5 border-t border-line pt-4 text-muted">
          {isToday ? "Hari ini" : "Tes berikutnya"} <span className="block font-medium text-ink">{date}</span>
        </p>
      </div>
    </div>
  );
};

export default Countdown;
