// Images live in /public/images (put your own files there with these names)
export const menuItems = [
  { label: "Hero", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gear", href: "#gear" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

export const heroContent = {
  kicker: "Recording Studio",
  title: "PURE SOUND",
  text: "A place where every note is heard. Record, mix and master your music in a space built for sound.",
  image: "/images/hero-studio.jpg",
};

export const aboutContent = {
  image: "/images/about-studio.jpg",
  title: "About Us",
  paragraphs: [
    "Pure Sound is an independent recording studio built by musicians for musicians. Our acoustically treated rooms and carefully selected gear help artists capture their sound without compromise.",
    "From the first vocal take to the final master, we guide every project with patience, taste and technical precision.",
  ],
};

export const services = [
  {
    id: "recording",
    icon: "mic",
    image: "/images/service-recording.jpg",
    title: "Vocal Recording",
    text: "Professional tracking sessions in a treated acoustic space with top-tier microphones and analog gear. We'll capture the perfect take for your track.",
  },
  {
    id: "mixing",
    icon: "mixer",
    image: "/images/service-mixing.jpg",
    title: "Audio Mixing",
    text: "We'll balance all your recorded tracks, polish the EQ, add effects, and make sure every instrument and vocal sits perfectly in the mix.",
  },
  {
    id: "mastering",
    icon: "wave",
    image: "/images/service-mastering.jpg",
    title: "Mastering",
    text: "The final step for release-ready sound. We optimize your mix for streaming platforms, vinyl, and radio, ensuring maximum loudness and clarity.",
  },
];

export const gearCategories = [
  {
    id: "microphones",
    image: "/images/gear-microphones.jpg",
    title: "Microphones",
    text: "Neumann U87 Ai, AKG C414, Shure SM7B",
  },
  {
    id: "consoles",
    image: "/images/gear-console.jpg",
    title: "Mixing Consoles",
    text: "SSL 4000 Series, Neve 5088",
  },
  {
    id: "monitors",
    image: "/images/gear-monitors.jpg",
    title: "Studio Monitors",
    text: "Adam A7X, Yamaha NS-10, Genelec 8030",
  },
  {
    id: "outboard",
    image: "/images/gear-outboard.jpg",
    title: "Preamps & Outboard",
    text: "Neve 1073, Universal Audio 1176, LA-2A",
  },
  {
    id: "headphones",
    image: "/images/gear-headphones.jpg",
    title: "Headphones",
    text: "Beyerdynamic DT 770 Pro, Sennheiser HD 600",
  },
];

export const team = [
  {
    id: 1,
    name: "Timosha",
    role: "Lead Sound Engineer",
    photo: "/images/team-timosha.jpg",
  },
  {
    id: 2,
    name: "Tosha",
    role: "Mixing Engineer",
    photo: "/images/team-tosha.jpg",
  },
  {
    id: 3,
    name: "Stepan",
    role: "Mastering Engineer",
    photo: "/images/team-stepan.jpg",
  },
  {
    id: 4,
    name: "Galechka",
    role: "Manager",
    photo: "/images/team-galechka.jpg",
  },
];

export const contactInfo = {
  email: "hello@puresound.studio",
  phone: "+1 (555) 014-2290",
  address: "24 Vinyl Street, Amsterdam",
  hours: "Mon–Sat, 10:00–22:00",
};

export const socials = [
  { name: "instagram", label: "Instagram", href: "https://instagram.com" },
  { name: "youtube", label: "YouTube", href: "https://youtube.com" },
  { name: "facebook", label: "Facebook", href: "https://facebook.com" },
];

export const faqItems = [
  {
    question: "What is mastering?",
    answer:
      "Mastering is the final step of music production, done after mixing. We balance the overall tone, control dynamics and set the final loudness of your track. The result sounds consistent and polished on any playback system.",
  },
  {
    question: "How do I know my track is ready for mixing?",
    answer:
      "Your arrangement should be finished and all parts recorded and edited. Tuning, timing fixes and unwanted noises should already be cleaned up. If you are still adding or changing parts, the project is not ready yet.",
  },
  {
    question: "What are the technical requirements for mixing?",
    answer:
      "Please send each track as a separate WAV file, 24-bit, at the original session sample rate. All files should start at the same point and have the same length. Leave your tracks without limiters or heavy master-bus processing.",
  },
  {
    question: "How do I place an order?",
    answer:
      "Send us a message with a short description of your project and the service you need. We will confirm the price and deadline, and after a deposit we start working. You will receive the first version within the agreed time.",
  },
  {
    question: "What if I don't like the result?",
    answer:
      "Every order includes free revisions, so you can tell us what to change. We will adjust the mix or master until you are happy with it. If we cannot reach a result you like, we will discuss a partial refund.",
  },
  {
    question: "What are your working hours?",
    answer:
      "The studio is open Monday to Saturday, from 10:00 to 22:00. Sundays are reserved for maintenance and private projects. We answer emails outside working hours too, usually within one business day.",
  },
];

export const footerLinks = [
  { label: "Loyalty Program", href: "/loyalty-program" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "CCTV Policy", href: "/cctv-policy" },
];
