import { useEffect, useMemo, useState } from "react";

function formatDateInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getNextAnniversaryDate(month, day) {
  const now = new Date();
  const currentYear = now.getFullYear();
  let nextDate = new Date(currentYear, month - 1, day);

  if (
    nextDate.getMonth() !== month - 1 ||
    nextDate.getDate() !== day ||
    nextDate.getTime() <= now.getTime()
  ) {
    nextDate = new Date(currentYear + 1, month - 1, day);
  }

  return formatDateInput(nextDate);
}

function getTimeLeft(targetDate) {
  const now = new Date().getTime();
  const target = new Date(targetDate).getTime();
  const difference = target - now;

  if (Number.isNaN(target) || difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  };
}

function CountdownSection({ id, content }) {
  const initialDate =
    content.anniversaryMonth && content.anniversaryDay
      ? getNextAnniversaryDate(content.anniversaryMonth, content.anniversaryDay)
      : content.defaultDate;

  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(initialDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(selectedDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [selectedDate]);

  const units = useMemo(
    () => [
      { label: "Days", value: timeLeft.days },
      { label: "Hours", value: timeLeft.hours },
      { label: "Minutes", value: timeLeft.minutes },
      { label: "Seconds", value: timeLeft.seconds }
    ],
    [timeLeft]
  );

  return (
    <section id={id} className="reveal romantic-card">
      <h2 className="section-title">{content.heading}</h2>
      <div className="mx-auto mt-7 max-w-sm">
        <label className="mb-2 block text-sm text-pink-50/85" htmlFor="anniversaryDate">
          Pick our special date
        </label>
        <input
          id="anniversaryDate"
          type="date"
          value={selectedDate}
          onChange={(event) => setSelectedDate(event.target.value)}
          className="w-full rounded-xl border border-pink-100/30 bg-pink-50/10 px-4 py-2 text-pink-50 outline-none transition focus:border-rose"
        />
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="rounded-2xl border border-pink-100/30 bg-gradient-to-b from-pink-100/25 to-fuchsia-200/5 p-4 text-center shadow-romantic animate-fadeInUp"
          >
            <p className="text-3xl font-bold text-cream sm:text-4xl">{String(unit.value).padStart(2, "0")}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-pink-100/75">{unit.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CountdownSection;
