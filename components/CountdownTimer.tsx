"use client";

import { useEffect, useState } from "react";
import { PRESALE_END_DATE } from "@/lib/constants";

function getTimeLeft() {
  const diff = new Date(PRESALE_END_DATE).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownTimer() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(interval);
  }, []);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <div className="flex gap-4 md:gap-8 justify-center mt-10">
      {units.map((u) => (
        <div key={u.label} className="text-center">
          <div className="text-3xl md:text-5xl font-bold accent-text bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:px-6 md:py-4 min-w-[70px]">
            {String(u.value).padStart(2, "0")}
          </div>
          <div className="text-xs md:text-sm text-gray-400 mt-2 uppercase tracking-wide">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}