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
  weddingDate: "2027-02-04T15:00:00+05:30",
  displayDate: "Thursday, February 4th, 2027",
  tagline: `Together since childhood.\nForever begins now.`,

  // Background music (place dreamy-onoychenko.mp3 inside editable/assets/)
  music: {
    src: "./editable/assets/dreamy-onoychenko.mp3",
    title: "Dreamy — Onoychenko",
  },

  hero: {
    // Full combined childhood photo of both Romy & Jugil (shown uncropped in Hero)
    childhoodCouple: "./editable/assets/childhood-couple.jpg",
    childhoodBride: "./editable/assets/childhood-bride.png",
    childhoodGroom: "./editable/assets/childhood-groom.png",
    portraitBride: "./editable/assets/portrait-bride.jpg",
    portraitGroom: "./editable/assets/portrait-groom.jpg",
    bodyBride: "./editable/assets/body-bride.png",
    bodyGroom: "./editable/assets/body-groom.png",
  },

  story: [
    {
      date: "The Unexpected Beginning",
      title: "A Funny Little Coincidence",
      text: "It all started with our parents playing matchmakers. Neither of us had any big expectations, and as it turns out, we were both in Kerala for a little holiday around the same time, without even knowing the other was there! Looking back, the timing couldn’t have been more amusing. Life was clearly planning something behind our backs.",
    },
    {
      date: "The First Meeting",
      title: "Not Quite Your Typical First Date",
      text: "Our first date was a family affair — quite literally, because our parents came along! Romy, who would usually have plenty to say, wasn’t exactly thrilled to be there. Jugil, on the other hand, seemed perfectly comfortable and had no trouble keeping things going. But somewhere between the awkward beginnings and the conversations that followed, we both felt a little something. So, we decided to give it a chance.",
    },
    {
      date: "Getting to Know Each Other",
      title: "A Little Bit Alike, A Little Bit Different",
      text: "What followed was a lot of conversations, laughter and slowly discovering each other. We realised we had so much in common, yet were different in all the ways that made things interesting. We didn’t rush anything. We took our time, figured each other out and built something that became far more meaningful than either of us had expected.",
    },
    {
      date: "February 2027",
      title: "And Here We Are!",
      text: "Funny how a meeting neither of us had planned turned into a life neither of us wants to imagine without the other. From an introduction arranged by our parents to choosing each other for all the days ahead, we’re so glad we gave this little coincidence a chance. Now, it’s time for our favourite people to celebrate with us as we begin our next adventure!",
    },
  ],

  details: {
    ceremony: {
      title: "Church Wedding",
      venue: "St Jude Church, Kurumbalakotta",
      time: "3:00 PM",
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
      "Church wedding at St Jude Church, Kurumbalakotta at 3:00 PM, followed by reception at St Joseph’s Church, Chundakkara.",
    durationHours: 3,
  },

  footer: {
    thanks: "Thank you for celebrating with us",
    copyright: "© 2027 Romy & Jugil · Handcrafted with love by InviteStory",
  },
};
