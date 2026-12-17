import type { SiteData } from "./types";
import treasureHunt from "./content/events/treasure-hunt.json";
import singing from "./content/events/singing.json";
import painting from "./content/events/painting.json";
import quiz from "./content/events/quiz.json";
import mime from "./content/events/mime.json";
import blockAndTackle from "./content/events/block-and-tackle.json";
import surpriseEvent from "./content/events/surprise-event.json";
import reels from "./content/events/reels.json";
import lightPhotography from "./content/events/light-photography.json";

/**
 * All text on the site lives here. Edit the values; the shape is checked by src/types.ts.
 * Seeded from the 2026 site. Anything marked UPDATE is year-specific, anything marked UNVERIFIED was copied
 * from 2026 and must be confirmed before publishing.
 */
export const data: SiteData = {
  site: {
    name: "NeoBlaze",
    year: "2027", // UPDATE each year
    subtitle: "Inter Church Youth Festival",
    tagline: "A one day youth festival with treasure hunts, music, reels, and more.", // used for the share preview in Part 9
    logo: "logo.webp",
    motto: "Bringing up youth in God",
  },

  nav: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "theme", label: "Theme" },
    { id: "events", label: "Events" },
    { id: "schedule", label: "Schedule" },
    { id: "general-rules", label: "Rules" },
    { id: "contacts", label: "Contact" },
  ],

  eventInfo: {
    date: "Saturday, 23 January 2027",
    time: "9:30 am",
    venue: "CSI Church of Jesus Christ",
    address: "1/3, SH 49, PRS Nagar, Bharathi Nagar, Palavakkam, Chennai, Tamil Nadu 600041",
    // UNVERIFIED: open this link once and check it lands on the church.
    mapLink: "https://maps.app.goo.gl/r6vGZ9J2d7xYwS3f9",
    startsAt: "2027-01-23T09:30:00+05:30", // countdown target, with the +05:30 India offset
  },

  hero: {
    description: "Come with an open heart. Leave with a renewed mind.",
    image: { src: "/church.webp", alt: "CSI Church of Jesus Christ", caption: "CSI Church of Jesus Christ" },
    buttons: { events: "View events", map: "Open in Google Maps" },
    countdown: {
      labels: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" },
      liveText: "The event is live",
    },
  },

  about: {
    label: "Who we are",
    title: "About NeoBlaze",
    paragraphs: [
      "NeoBlaze is the premier inter-church youth event hosted by the CJC Youth Fellowship, igniting hearts for Christ! We gather youth from 15 to 20 churches for a day packed with high-energy competition and powerful fellowship.",
      "This isn't just about winning prizes. It's about discovering God-given talents, building lasting friendships across different congregations, and uniting under one banner of faith. Get ready for a day of fun, challenge, and spiritual growth.",
    ],
    expectationsLabel: "What to expect",
    expectations: [
      "High-energy competitions",
      "A space to showcase your unique talents",
      "New friendships and connections across churches",
      "A vibrant, Christ-centered atmosphere",
    ],
    ageGroupLabel: "Age group",
    ageGroup: "18 to 35",
    mottoLabel: "Our motto",
    motto: "Bringing up youth in God",
  },

  // UPDATE: the whole theme block changes every year (2026 was "Teshuvah").
  theme: {
    label: "This year's theme",
    title: "Metanoia",
    subtitle: "Be Transformed",
    description:
      "Metanoia is a call to today’s youth to be truly transformed, not merely informed. We are surrounded by the patterns of this world, yet God invites us to a renewed mind and a changed heart. This is not a surface change but a deep turning, so that in every choice we can discern what is good, acceptable, and perfect in His sight.",
    connection: "", // the invitation has no separate connection text
    verse: {
      text: "“Do not be conformed to this world, but be transformed by the renewal of your mind, that by testing you may discern what is the will of God, what is good and acceptable and perfect.”",
      reference: "Romans 12:2",
      translation: "ESV", // UNVERIFIED: the invitation names the verse but not the version; the wording is the ESV
    },
  },

  tagLabels: { online: "Online", offline: "On-site" },

  sections: {
    events: {
      label: "Competitions",
      title: "Our events",
      intro: "Pick an event, read the rules, and get your church ready.",
    },
    details: {
      label: "Details and rules",
      title: "Event rules",
      intro: "Tap an event to read its rules and how to submit.",
    },
    schedule: { label: "The day", title: "Schedule" },
    rules: { label: "Please note", title: "General rules" },
    contacts: {
      label: "Get in touch",
      title: "Contact us",
      intro: "Questions about registration or your event? Call or email us.",
    },
  },

  ui: {
    filterAll: "All",
    cardCta: "Details and rules",
    rulesLabel: "Rules",
    submitLabel: "How to submit",
    deadlineLabel: "Deadline",
    mailButton: "Email your submission",
    callLabel: "Call the organisers",
    emailLabel: "Submissions and enquiries",
    venueLabel: "Venue",
  },

  // Event name, tag, tagline and Bible text live here. Description, facts, rules and submission details live in
  // src/content/events/<id>.json, which the event in-charges edit through the editor form. The Bible texts are suggestions (KJV).
  events: [
    {
      id: "singing",
      name: "Singing",
      mode: "offline",
      tagline: "Lift your voice, move the crowd, and sing a new song.",
      bible: { text: "“O sing unto the LORD a new song.”", reference: "Psalm 96:1" },
      ...singing,
    },
    {
      id: "painting",
      name: "Painting",
      mode: "offline",
      tagline: "Let your brush tell the story of transformation.", // UNVERIFIED: written for the 2027 site, not from the invitation
      bible: { text: "“The heavens declare the glory of God.”", reference: "Psalm 19:1" }, // UNVERIFIED: suggestion
      ...painting,
    },
    {
      id: "block-and-tackle",
      name: "Block & Tackle",
      mode: "offline",
      tagline: "Think on your feet and argue both sides of the story.",
      bible: { text: "“Be ready always to give an answer to every man that asketh you a reason of the hope that is in you.”", reference: "1 Peter 3:15" },
      ...blockAndTackle,
    },
    {
      id: "mime",
      name: "Mime",
      mode: "offline",
      tagline: "Say it all without saying a word.", // UNVERIFIED: written for the 2027 site, not from the invitation
      bible: { text: "“Be still, and know that I am God.”", reference: "Psalm 46:10" }, // UNVERIFIED: suggestion
      ...mime,
    },
    {
      id: "quiz",
      name: "Bible Quiz",
      mode: "offline",
      tagline: "Test your knowledge of the Word. Fast, fun, and challenging.",
      bible: { text: "“Study to shew thyself approved unto God.”", reference: "2 Timothy 2:15" },
      ...quiz,
    },
    {
      id: "surprise-event",
      name: "Surprise Event",
      mode: "offline",
      tagline: "Expect the unexpected. Anything could happen!",
      bible: { text: "“Call unto me, and I will answer thee, and shew thee great and mighty things.”", reference: "Jeremiah 33:3" },
      ...surpriseEvent,
    },
    {
      id: "treasure-hunt",
      name: "Treasure Hunt",
      mode: "offline",
      tagline: "Race through clues, solve the mystery, claim the treasure.",
      bible: { text: "“Seek, and ye shall find.”", reference: "Matthew 7:7" },
      ...treasureHunt,
    },
    {
      id: "reels",
      name: "Reels",
      mode: "online",
      tagline: "Create a viral-worthy reel before the event day.",
      bible: { text: "“Go ye into all the world, and preach the gospel to every creature.”", reference: "Mark 16:15" },
      ...reels,
    },
    {
      id: "light-photography",
      name: "Light Photography",
      mode: "online",
      tagline: "Paint with light and capture stunning images.",
      bible: { text: "“And God said, Let there be light: and there was light.”", reference: "Genesis 1:3" },
      ...lightPhotography,
    },
  ],

  generalRules: {
    items: [
      { label: "Age limit", content: "Participants should be of age 18-35.", icon: "user" },
      { label: "Reporting time", content: "Registration starts by 9:30 am.", icon: "clock" },
      { label: "Registration fees", content: "Church registration: Rs 1000/-. Individual registration: Rs 100/-.", icon: "church" },
      { label: "Discipline", content: "Keep up the TIME and maintain DISCIPLINE inside the church.", icon: "shield" },
      { label: "Final decision", content: "Judges' decision will be final for all events.", icon: "gavel" },
    ],
    finalNote: "Detailed judging criteria and any last-minute updates will be announced closer to the event date.",
  },

  // UNVERIFIED: the invitation only gives the 9:30 am registration; the other times are from 2026. Add `eventId` to a line to link it to an event.
  schedule: [
    {
      day: "Event day",
      date: "Saturday, 23 January 2027",
      items: [
        { time: "09:30 AM", title: "Registration & Fellowship" },
        { time: "10:00 AM", title: "Opening Session & Prayer" },
        { time: "10:30 AM", title: "Word Of God" },
        { time: "11:15 AM", title: "First Set of On-site Events" },
        { time: "01:00 PM", title: "Lunch Break" },
        { time: "02:00 PM", title: "Afternoon Events & Competitions" },
        { time: "05:30 PM", title: "Awards Ceremony & Closing Prayer" },
      ],
    },
  ],

  contacts: {
    list: [
      { name: "Abraham", phone: "9344045656" },
      { name: "Presley", phone: "9003126573" },
      { name: "Pravin", phone: "8122185678" },
      { name: "Alan", phone: "9940150411" },
    ],
  },

  submissions: {
    email: "csichurchofjesuschrist@gmail.com", // matches the 2027 invitation
    instructions: "Email your submission to the address below. Include your church name and a contact person.",
    mailBody: "Church name:\nContact person:\nPhone number:\nLink to the submission:\n",
  },

  footer: {
    hostedBy: "Hosted by CJC Youth Fellowship",
    disclaimer: "By entering the venue you agree to be photographed and to respect all participants and volunteers.",
  },
};
