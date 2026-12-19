export const wedding = {
  shortNames: "John Mark & Ailyn Grace",
  groom: "John Mark Andres",
  bride: "Ailyn Grace Salvador Abad",
  date: "Wednesday, December 30, 2026",
  startISO: "2026-12-30T09:00:00+08:00",
  endISO: "2026-12-30T15:00:00+08:00",
  time: "9:00 AM",
  venue: "DNM Catering and Events",
  address: "Muñoz West, Roxas, Isabela, Philippines",
  maps: "https://maps.app.goo.gl/Q722oL141E4DA7fw7",
  calendarTitle: "John Mark & Ailyn Grace's Wedding",
  message:
    "Join us as we celebrate love, laughter, and a beautiful new beginning together.",
  reminders: [
    {
      title: "Guest Arrival",
      text: "Please arrive a little before 9:00 AM so we can begin our celebration on time.",
    },
    {
      title: "One Venue",
      text: "Our wedding ceremony and reception will be held at the same venue.",
    },
  ],
  // Add 3–5 approved couple photos to public/photos and list their filenames here.
  photos: [] as { src: string; alt: string }[],
  // Background music. Starts when the guest taps the envelope; loops; pause/play button after.
  musicSrc: "/music/die-with-a-smile-acoustic.mp3",
};
