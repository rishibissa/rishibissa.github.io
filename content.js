/* =====================================================================
   YOUR WEBSITE CONTENT  —  this is the ONLY file you need to edit.
   =====================================================================

   HOW TO EDIT (3 simple rules):
   1. Only change the words INSIDE the "double quotes".
   2. Keep every comma , and every bracket [ ] { } exactly where it is.
   3. To add a new item (a film, an event, a photo), copy one whole
      block from { to }, paste it right below, add a comma between
      them, and change the words.

   Photos go in the "photos" folder. Write the file name here exactly,
   e.g. "photos/headshot-1.jpg". Until a photo exists, the site shows a
   grey box telling you which file it is waiting for.

   Want to hide a section? Leave its list empty, like this:  []
   ===================================================================== */

window.SITE = {

  /* ---------- BASICS ---------- */
  name: "Rishi Bissa",
  roles: ["Actor", "Emcee"],
  basedIn: "Mumbai, India",
  tagline: "Actor for film and screen. Emcee for stages across India.",
  heroPhoto: "photos/hero.jpg",           // your best headshot, tall (portrait) works best
  heroVideo: "https://youtu.be/lTwOy4kRhvI",  // background video: a YouTube link or "videos/intro.mp4"
  videoFirst: false,                     // minimal layout: true = video in the first frame, false = headshot first, video next
  showreel: "",                           // paste a YouTube link here, e.g. "https://www.youtube.com/watch?v=abc123"
  resumeFile: "",                         // optional: put resume.pdf in this folder and write "resume.pdf"

  // Turn this to false once you have replaced the sample text.
  showSampleNotice: true,

  /* ---------- LOOK ----------
     layout:  "studio" (minimal, framed slideshow) or "cinema" (full-screen)
     Minimal colours: "studio", "graphite", "espresso" (dark) or "ivorytan", "gallery", "stone" (light)
     Minimal fonts:   "studio", "josefin", "tenor", "garamond" or "italiana"
     Try them live with the Style button, then write your choice here.
     Set showStylePicker to false before the site goes public.
  */
  layout: "studio",       // "studio" (minimal, framed slideshow) or "cinema" (full-screen)
  colours: "studio",
  fonts: "studio",
  showStylePicker: false,

  /* ---------- ABOUT ME (each line in quotes is one paragraph) ---------- */
  about: [
    "Write two or three short paragraphs about yourself here. Start with who you are: an actor and emcee based in your city, and what you love about performing.",
    "Mention your feature film debut, the kind of roles you are drawn to, and the stages and events you have hosted.",
    "End with what you are looking for next: auditions for film, web series, ads and theatre, and hosting for corporate and live events."
  ],

  /* ---------- PROFILE / BIO DATA (what casting directors look for) ---------- */
  profile: [
    ["Screen age", "Late 20s"],
    ["Height", "6 ft"],
    ["Complexion", "Fair"],
    ["Facial hair", "Full beard"],
    ["Eyes", "Dark brown"],
    ["Hometown", "Nashik"],
    ["Based in", "Mumbai"]
  ],
  languages: ["Hindi", "English", "Marwadi", "Marathi"],

  /* ---------- TALENTS & SKILLS ---------- */
  talents: ["Singing", "Dance (basic)", "Kalarippayattu (beginner)", "Swimming", "Ukulele", "Mimicry", "Accents", "Driving", "Motorcycle riding"],

  /* ---------- ACTING CREDITS ----------
     type can be anything: "Feature film", "Web series", "Short film", "Theatre", "Ad"
  */
  credits: [
    { year: "2025", title: "Feature film title", type: "Feature film", role: "Your role", director: "Director name", note: "Theatrical release" },
    { year: "2024", title: "Project title", type: "Short film", role: "Your role", director: "Director name", note: "" },
    { year: "2023", title: "Play title", type: "Theatre", role: "Your role", director: "Director name", note: "Theatre group or venue" }
  ],

  /* ---------- TRAINING ---------- */
  training: [
    { year: "2022", course: "Acting course name", school: "Institute or teacher", detail: "Duration, e.g. 6-month full-time programme" },
    { year: "2021", course: "Workshop name", school: "Institute or teacher", detail: "What you learned, e.g. Meisner, voice, camera acting" }
  ],

  /* ---------- PHOTOS ---------- */
  photos: [
    { file: "photos/headshot-1.jpg", caption: "Headshot" },
    { file: "photos/headshot-2.jpg", caption: "Headshot" },
    { file: "photos/full-length.jpg", caption: "Full length" },
    { file: "photos/on-set-1.jpg", caption: "On set" },
    { file: "photos/on-stage-1.jpg", caption: "Hosting" },
    { file: "photos/on-stage-2.jpg", caption: "Hosting" }
  ],

  /* ---------- VIDEOS (YouTube links work best) ----------
     kind: "Acting" or "Hosting"
  */
  videos: [
    { title: "Scene from your film", kind: "Acting", link: "" },
    { title: "Monologue", kind: "Acting", link: "" },
    { title: "Hosting highlights", kind: "Hosting", link: "" }
  ],

  /* ---------- EMCEE / HOSTING ---------- */
  emceeIntro: "Bilingual host for corporate events, award nights, weddings, college festivals and brand launches. Write one or two lines about your hosting style here.",
  eventTypes: ["Corporate events", "Award nights", "Weddings", "College festivals", "Brand launches", "Concerts"],
  events: [
    { name: "Event name", type: "Corporate event", city: "Mumbai", year: "2025" },
    { name: "Event name", type: "Award night", city: "Delhi", year: "2025" },
    { name: "Event name", type: "Wedding", city: "Jaipur", year: "2024" },
    { name: "Event name", type: "College festival", city: "Pune", year: "2024" },
    { name: "Event name", type: "Brand launch", city: "Bengaluru", year: "2024" }
  ],

  /* ---------- CONTACT ----------
     Leave any of these as "" to hide it.
     Phone and WhatsApp: include country code, e.g. "+91 98765 43210"
  */
  contact: {
    email: "you@example.com",
    phone: "+91 00000 00000",
    whatsapp: "+91 00000 00000",
    instagram: "https://www.instagram.com/rishiibissa/",
    youtube: "",        // full link
    imdb: "https://www.imdb.com/name/nm17479970/",
    agentName: "",      // your agency or manager, if you have one
    agentEmail: "",
    agentPhone: ""
  }
};
