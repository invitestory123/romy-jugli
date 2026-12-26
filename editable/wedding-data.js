/**
 * wedding-data.js — Customer-facing editable data layer for ghibli-portrait
 * Edit this file to update couple names, wedding date, story chapters, venue, family, music, and images.
 */

window.WEDDING_DATA = {
  couple: {
    bride: "Romy Varghese",
    groom: "Jugil Joseph",
    brideShort: "Romy",
    groomShort: "Jugil",
  },

  // Drives countdown timer, calendar export, and date displays
  weddingDate: "2027-02-04T16:00:00+05:30",
  displayDate: "Thursday, February 4th, 2027",
  tagline: `Together since childhood.\nForever begins now.`,

  // Background music (place dreamy-onoychenko.mp3 inside editable/assets/)
  music: {
    src: "./editable/assets/dreamy-onoychenko.mp3",
    title: "Dreamy — Onoychenko",
  },

  hero: {
    childhoodBride: "./editable/assets/childhood-bride.png",
    childhoodGroom: "./editable/assets/childhood-groom.png",
    portraitBride: "./editable/assets/portrait-bride.jpg",
    portraitGroom: "./editable/assets/portrait-groom.jpg",
    bodyBride: "./editable/assets/body-bride.png",
    bodyGroom: "./editable/assets/body-groom.png",
  },

  story: [
    {
      title: "Two Little Hearts",
      date: "The Early Days",
      text: "Long before our paths crossed, two bright smiles and curious hearts were growing up — unaware of the beautiful forever waiting ahead.",
    },
    {
      title: "The Journey",
      date: "Growing Together",
      text: "Through shared laughter, quiet walks, late-night conversations, and endless memories, what began as a spark gently grew into home.",
    },
    {
      title: "The Promise",
      date: "She Said Yes",
      text: "Hand in hand with hearts full of gratitude and a ring to seal the promise, Jugil asked — and Romy said yes to a lifetime together.",
    },
    {
      title: "The Wedding",
      date: "February 2027",
      text: "Now we begin our greatest chapter together at St Jude Church, Kurumbalakotta. We would be honoured to have you celebrate with us.",
    },
  ],

  details: {
    ceremony: {
      title: "Church Wedding",
      venue: "St Jude Church, Kurumbalakotta",
      time: "4:00 PM",
      note: "Kottathara P.O., Wayanad, Kerala 673124",
    },
    reception: {
      title: "Wedding Reception",
      venue: "St Joseph’s Church, Chundakkara",
      time: "Following the Ceremony",
      note: "Pallikkunnu P.O., Wayanad, Kerala 673124",
    },
  },

  venue: {
    name: "St Jude Church, Kurumbalakotta",
    address: "Kottathara P.O., Wayanad, Kerala 673124",
    mapQuery: "St Jude Church Kurumbalakotta Wayanad Kerala",
    label: "Church Wedding",
  },

  receptionVenue: {
    name: "St Joseph’s Church, Chundakkara",
    address: "Pallikkunnu P.O., Wayanad, Kerala 673124",
    mapQuery: "St Joseph's Church Chundakkara Wayanad Kerala",
    label: "Reception",
  },

  gallery: [
    {
      src: "./editable/assets/gallery-1.jpg",
      alt: "Smiling hand in hand beneath the city lights",
    },
    {
      src: "./editable/assets/gallery-2.jpg",
      alt: "Side by side on a quiet evening walk",
    },
    {
      src: "./editable/assets/gallery-3.jpg",
      alt: "The ring — holding onto forever",
    },
    {
      src: "./editable/assets/gallery-4.jpg",
      alt: "Walking hand in hand through the night",
    },
    {
      src: "./editable/assets/gallery-5.jpg",
      alt: "Wrapped in love",
    },
    {
      src: "./editable/assets/gallery-6.jpg",
      alt: "A quiet moment frozen in time",
    },
  ],

  // Optional: set families object below once you have family photos and member names.
  families: null,
  /*
  families: {
    bride: {
      label: "The Bride's Family",
      title: "The Vargheses",
      photo: "./editable/assets/family-bride.jpg",
      members: [
        { name: "Parent Name", relation: "Mother of the Bride" },
        { name: "Parent Name", relation: "Father of the Bride" },
      ],
    },
    groom: {
      label: "The Groom's Family",
      title: "The Josephs",
      photo: "./editable/assets/family-groom.jpg",
      members: [
        { name: "Parent Name", relation: "Mother of the Groom" },
        { name: "Parent Name", relation: "Father of the Groom" },
      ],
    },
  },
  */

  calendar: {
    title: "Romy & Jugil — Wedding",
    description:
      "Church wedding at St Jude Church, Kurumbalakotta at 4:00 PM, followed by reception at St Joseph’s Church, Chundakkara.",
    durationHours: 3,
  },

  footer: {
    thanks: "Thank you for celebrating with us",
    copyright: "© 2027 Romy & Jugil · Handcrafted with love by InviteStory",
  },
};
