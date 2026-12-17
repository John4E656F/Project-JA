import { wedding } from "./wedding";

export function googleCalendarUrl() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: wedding.calendarTitle,
    dates: `${wedding.calendarStartUTC}/${wedding.calendarEndUTC}`,
    details: `${wedding.ceremonyLabel}. Get directions: ${wedding.maps}`,
    location: `${wedding.venue}, ${wedding.address}`,
    ctz: "Asia/Manila",
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
