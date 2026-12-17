"use client";

import { useState } from "react";
import { googleCalendarUrl } from "@/lib/calendar";
import { button, heading, section, wrap } from "./ui";

export function AddToCalendar() {
  const [added, setAdded] = useState(false);

  return (
    <section className={`${section} bg-blush-3`}>
      <div className={`reveal ${wrap}`}>
        <h2 className={heading}>Keep the date</h2>
        <p className="mx-auto mt-3 mb-6 max-w-[340px] text-[19px]">
          Add our wedding to your calendar so you won&apos;t miss it.
        </p>
        <a
          href={googleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setAdded(true)}
          className={`${button} ${added ? "bg-gold text-maroon-2" : "bg-maroon text-[#fff6ef]"}`}
        >
          {added ? "Added to calendar ✓" : "Add to Google Calendar"}
        </a>
      </div>
    </section>
  );
}
