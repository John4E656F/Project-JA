// All wedding facts live here. Edit this file to change the invitation's content.

export type WeddingEvent = {
  name: string;
  date: string;
  time: string;
  venue: string;
};

export const wedding = {
  groom: "John Mark Andres",
  bride: "Ailyn Grace Salvador Abad",
  shortNames: "John Mark & Ailyn Grace",
  monogram: "J&A",

  // Ceremony start, Asia/Manila (UTC+8). Used by the countdown.
  startISO: "2026-12-30T09:00:00+08:00",
  // Calendar event window in UTC (09:00–15:00 Manila).
  calendarStartUTC: "20261230T010000Z",
  calendarEndUTC: "20261230T070000Z",

  weekday: "Wednesday",
  day: "30",
  month: "December",
  year: "2026",
  dateLong: "Wednesday, December 30, 2026",
  dateShort: "December 30, 2026",
  time: "9:00 AM",

  ceremonyLabel: "Wedding Ceremony & Reception",
  venue: "DNM Catering and Events",
  address: "Muñoz West, Roxas, Isabela, Philippines",
  addressShort: "Muñoz West, Roxas, Isabela",
  maps: "https://maps.app.goo.gl/Q722oL141E4DA7fw7",
  calendarTitle: "John Mark & Ailyn Grace's Wedding",

  events: [
    {
      name: "Wedding Ceremony & Reception",
      date: "Wednesday, December 30, 2026",
      time: "9:00 AM",
      venue: "DNM Catering and Events, Muñoz West, Roxas, Isabela",
    },
  ] as WeddingEvent[],

  dressCode: {
    style: "Semi-Formal",
    note: "Classy but comfortable",
    motif: [
      { name: "Burgundy", hex: "#72283b" },
      { name: "Nude", hex: "#d8b8a6" },
    ],
  },

  notes: [
    {
      title: "Guest arrival",
      text: "Please arrive a little before 9:00 AM so we can begin our celebration on time.",
    },
    {
      title: "Photos are welcome",
      text: "We'd love for you to capture and share the beautiful moments of our special day!",
    },
  ],

  closing: {
    line: ["One love. One lifetime.", "One beautiful beginning."],
    quote: "We can't wait to celebrate with you!",
  },

  // Add couple photos to public/photos and list them here to show the gallery.
  photos: [] as { src: string; alt: string }[],
  // Add a licensed audio file to public/music and set its path to show the music button.
  musicSrc: "",
};
