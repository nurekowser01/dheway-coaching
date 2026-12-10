export const site = {
  name: "Dhe Way® Coaching",
  shortName: "Dhe Way®",
  brand: "Edge Walker",
  tagline: "Helping people live their best life",
  email: "edgewalker@dhewaycoaching.com",
  location: "Denver, CO, US",
  description:
    "Life coaching, executive coaching, and spiritual coaching with the Dhe Way® system — helping individuals, teams, and organizations thrive.",
  bookUrl:
    "https://he.kendallhunt.com/product/competent-leaders-integrated-approach-leadership-life-work-and-business",
  scheduleUrl: `mailto:edgewalker@dhewaycoaching.com?subject=${encodeURIComponent("Discovery session request")}`,
  social: {
    instagram: "#",
    x: "#",
    tiktok: "#",
    youtube: "#",
  },
} as const;

export const nav = [
  { href: "#about", label: "About", id: "about" },
  { href: "#method", label: "Method", id: "method" },
  { href: "#coaching", label: "Coaching", id: "coaching" },
  { href: "#book", label: "Book", id: "book" },
  { href: "#contact", label: "Contact", id: "contact" },
] as const;

export const hero = {
  brand: "Dhe Way® Coaching",
  eyebrow: "Edge Walker",
  headline: "One step at a time — and you will have transformed your life.",
  support:
    '"A journey of a thousand miles begins with a single step" (Lao Tzu). That is all you have to do today.',
} as const;

export const credentials = [
  "ICF",
  "Gallup Strengths",
  "HeartMath",
  "10,000+ hours",
  "50+ countries",
] as const;

export const about = {
  whoIAm: {
    title: "Who I Am",
    paragraphs: [
      "I am a life coach, executive/business coach, and spiritual coach, with more than 30 years of experience. I currently live in Denver, CO, US. I have a bachelor's degree in Ecology (University of Palermo and University of Granada) and a PhD in Economic and Business Anthropology (University of Florence), with research conducted in the USA.",
      'I am certified by the International Coaching Federation (ICF), Gallup Global Strengths, and HeartMath. I did not let "school" and certifications get in the way of my "education."',
      "I am a global citizen who has lived, studied, and worked in more than 50 countries, collaborating with companies, business schools, institutes, governmental initiatives, and the United Nations. I am fluent in English, Spanish, and Italian, and I am learning French and Portuguese.",
      "My passions include cooking natural foods, energy work, and ancient civilizations. I love hiking and beaches, and quality time with my partner and friends. I work remotely with individuals, teams, and organizations in the US and globally.",
      "I draw on proven best practices from sciences, traditions, and cultures. Elders named me Edge Walker after a ceremony — and that name is now part of my legal name.",
    ],
  },
  whyIDoIt: {
    title: "Why I Do It",
    paragraphs: [
      "I was born in a little town near Venice and moved to Sicily when I was 4 years old. Those were the years in which the Italian government was at war with the mafia. That atmosphere of constant tension, combined with my parents splitting and a difficult schooling experience, led to illness and suffering — and eventually to healing through holistic and indigenous paths.",
      "That journey became a calling: to help others stop suffering and surviving, and start thriving — and to contribute to healthier relationships, communities, and our relationship with the planet.",
      "I work with individuals, couples, groups, and organizations.",
    ],
  },
  workWithMe: {
    title: "Work With Me",
    paragraphs: [
      "To work with me, you must sincerely want to change your life — a desire to stop suffering and surviving, and start thriving. I am not a therapist. To work with me you must decide to get serious about transformation.",
      "Spirituality is welcome but optional, and it is framed in a non-religious way. I also lead retreats: 5-day experiences for up to 10 people, in Italy or other summer locations. Participants must work with me for a full year first. Retreats are also available for teams and organizations.",
    ],
  },
} as const;

export const method = {
  whatIDo: {
    title: "What I Do",
    body: "As a coach, I empower individuals, teams, and organizations to live their best life and career. I use a multidisciplinary methodology that combines approaches from different sciences, traditions, and cultures — creating breakthroughs with clarity, love, and firmness across relationships, health, wealth, work, enjoyment, and spirituality.",
    disciplines:
      "The work draws on anthropology, psychology, neuroscience, ecology, systems thinking, leadership, mindfulness, shamanism, Buddhism, and spirituality — aligned with a paradigm of the heart (love).",
  },
  howIDoIt: {
    title: "How I Do It",
    intro:
      "Dhe Way® Coaching DNA is what makes the Dhe Way® system unique — its references, methodology, and effectiveness. This DNA has not been created by artificial intelligence; it was developed through years of practice, research, and teaching.",
    dna: [
      {
        title: "Research",
        detail: "Grounded in ongoing inquiry and evidence from practice.",
        image: "/images/dna/research.jpg",
      },
      {
        title: "Science",
        detail: "Newtonian and quantum perspectives on how change happens.",
        image: "/images/dna/science.jpg",
      },
      {
        title: "Holistic",
        detail: "Body, mind, heart, spirit, and culture together.",
        image: "/images/dna/holistic.jpg",
      },
      {
        title: "Diverse view",
        detail: "Multiple cultures, disciplines, and ways of knowing.",
        image: "/images/dna/diverse-view.jpg",
      },
      {
        title: "East–West balance",
        detail: "Eastern and Western approaches in dialogue.",
        image: "/images/dna/east-west.jpg",
      },
      {
        title: "Ancient roots",
        detail: "Vision quest, animal medicine, numerology, and more.",
        image: "/images/dna/ancient-roots.jpg",
      },
      {
        title: "Vibrational / metaphysical",
        detail: "Including law of attraction principles.",
        image: "/images/dna/vibrational.jpg",
      },
      {
        title: "Heart intelligence",
        detail: "Brain–heart coherence and HeartMath-informed practice.",
        image: "/images/dna/heart-intelligence.jpg",
      },
      {
        title: "Spiritual coaching",
        detail: "Optional, non-religious spiritual depth.",
        image: "/images/dna/spiritual-coaching.jpg",
      },
      {
        title: "Map of the work",
        detail: "A clear path through the Dhe Way® process.",
        image: "/images/dna/map-of-the-work.jpg",
      },
    ],
  },
  livingBestLife: {
    eyebrow: "What does it mean",
    title: "Living Your Best Life?",
    intro:
      "What makes a full and meaningful life? While the answer is personal, according to Dhe Way® research and practices there are six areas of development that, when fulfilled, help you thrive.",
    areas: [
      { title: "Relationships", image: "/images/areas/relationships.jpg" },
      { title: "Health", image: "/images/areas/health.jpg" },
      { title: "Wealth", image: "/images/areas/wealth.jpg" },
      { title: "Work", image: "/images/areas/work.jpg" },
      { title: "Fun and play", image: "/images/areas/fun-and-play.jpg" },
      { title: "Spirituality", image: "/images/areas/spirituality.jpg" },
    ],
    framing:
      "Most people move between suffering, surviving, and thriving. Dhe Way® helps you express more of your potential across these six areas.",
    certification:
      "Dhe Way® coaching certifications are available for other coaches or long-term coachees, requiring a minimum of 300 hours of work with me, plus post-certification training and supervision.",
  },
  system: {
    title: "Dhe Way® System Explained",
    intro:
      "I developed Dhe Way® throughout years of practice, research, and teaching in several countries. It was copyrighted in November 2020 in the USA and in the following years across the globe. The seven pillars all start with D — and connect to Dharma.",
    pillars: [
      {
        name: "Dreams",
        image: "/images/pillars/dreams.jpg",
        alt: "Sunrise horizon over open landscape — vision and dreams",
        body: "Whether you are an individual, a team, or an organization, you have dreams you want to actualize. You work on vision, mission, values, mirror neurons, reticular activating system, and limbic resonance.",
      },
      {
        name: "Drive",
        image: "/images/pillars/drive.jpg",
        alt: "Warm light and focused energy — purpose and drive",
        body: "You have a subconscious drive that can either help or sabotage your life. You work on purpose, passion, poetry, intrinsic and extrinsic motivation, and the brain–heart connection.",
      },
      {
        name: "Directions",
        image: "/images/pillars/directions.jpg",
        alt: "Winding path through nature — direction and planning",
        body: "You define and plan directions to get “there.” You work on goal setting, planning, strategy, short vs. long term, SMART vs. DUMB goals, and heart–brain connection.",
      },
      {
        name: "Develop",
        image: "/images/pillars/develop.jpg",
        alt: "Young plant growing toward light — talent and growth",
        body: "I help you tap into your personal and professional talents so you can develop them and express your potential. You work on talent discovery, vision boards, inner work, strengths, emotional intelligence, and lifelong learning.",
      },
      {
        name: "Detox",
        image: "/images/pillars/detox.jpg",
        alt: "Clear flowing water — release and renewal",
        body: "You detox from what no longer serves you. You work on simplification, letting go, renewal, work–life balance, wellness, and happiness.",
      },
      {
        name: "Discipline",
        image: "/images/pillars/discipline.jpg",
        alt: "Steady footsteps on a path — consistency and mastery",
        body: "I teach you how to cultivate strong discipline to stay focused on what matters — mastery, consistency, relationships with habits, and thought–emotion–behavior patterns.",
      },
      {
        name: "Dharma",
        image: "/images/pillars/dharma.jpg",
        alt: "Open hands in soft light — service and dharma",
        body: "For those who desire it, you learn to follow your dharma — using what you have accomplished, your success and fulfillment, to serve your community, whether that is your neighborhood or the world. Ethics, self-actualization, cultural intelligence, heart intelligence, and interspecies intelligence.",
      },
    ],
  },
} as const;

export const packages = [
  {
    sessions: 10,
    price: "$2,500",
    framing: "About 2 months of work",
    perSession: "$250 per session",
    savings: "You save $250 overall",
    stripe: "https://buy.stripe.com/14A5kFbo3dyNgcgcJ01B603",
  },
  {
    sessions: 30,
    price: "$6,600",
    framing: "About 6 months of work",
    perSession: "$220 per session",
    savings: "You save $1,650 overall",
    stripe: "https://buy.stripe.com/00w5kFbo37ap8JOfVc1B602",
  },
  {
    sessions: 50,
    price: "$9,500",
    framing: "About one year of work",
    perSession: "$190 per session",
    savings: "You save $4,250 overall",
    stripe: "https://buy.stripe.com/aFacN70JpdyNd0438q1B601",
  },
  {
    sessions: 100,
    price: "$16,500",
    framing: "Within 365 days (~2 sessions/week)",
    perSession: "$165 per session",
    savings: "You save $11,000 overall",
    stripe: "https://buy.stripe.com/7sYaEZbo38et2lqcJ01B600",
  },
] as const;

export const coaching = {
  individual: {
    label: "Life coaching for individuals",
    title: "$165–275 per session",
    body: "Sessions last 50 minutes. Their price varies based on type of work, commitment, and frequency (a sliding scale is sometimes available to people who qualify). All coaching sessions are done remotely.",
    promoNote: "Package promo pricing is editable content — currently noted as valid for purchases by December 31, 2025.",
    extra:
      "I coach individuals, couples, groups, and organizations. Ask me for more information if you are interested in couple coaching or joining a group (group coaching sessions happen once per week and once per month).",
  },
  executive: {
    label: "Executive coaching for companies",
    title: "See details",
    body: "Sessions for corporate professionals vary based on level, type of coaching, location, and frequency. Coaching can be held in person, remotely, and/or in hybrid mode. General business coaching for SMEs may be priced lower.",
    points: [
      "CEO coaching, executive level, and coaching teams. I have more than 15 years of experience (more than 10,000 hours of professional coaching) coaching executive level / teaching MBA programs, and designing corporate programs.",
      "Specialized coaching (Strengths-based, HeartMath, Dhe Way®). I am trained and certified in all three, and experienced in using one or the other based on companies’ preference.",
      "Agreements can vary from one month of work to a year based on what the company wants to work on and based on frequency.",
      "Besides coaching, I also design and lead training in leadership development, emotional intelligence, mindfulness, negotiations, systems thinking, teamwork, and cross-cultural training (for expatriates).",
    ],
  },
  discovery: {
    title: "Schedule a discovery session",
    body: "Doing a discovery session is the easiest, fastest, and most effective way to find out right away if Dhe Way® and I are a good match for you. During a free 30-minute discovery session, we get to know each other, clarify your goals and motivation, and you get a taste of the coaching — plus time for questions.",
  },
  sessionExpect: {
    eyebrow: "Working with Edge",
    title: "What to expect during a typical session?",
    body: "At the end of the day (and at the beginning for that matter), beyond definitions and big concepts, Dhe Way® is about you — and about how to transform your life to become who you really are. Sessions create breakthroughs that are kind but firm. You show up here and now; we explore goals and motivation; and you leave with homework that keeps the work alive between sessions.",
  },
} as const;

export const book = {
  title: "Competent Leaders",
  subtitle: "Check out my book",
  body: "I authored Competent Leaders to give people a resource about coaching they can use during the work with me — so they have something with them once a session is over. It contains theory, practices, and tools. It also works as a textbook, HR manual, and coaching manual.",
  note: "Available from Kendall Hunt (not Amazon).",
} as const;

export const contact = {
  title: "Contact me",
  body: "Have questions about individual, couple, group, or executive coaching? Fill out the form below and I will get back to you shortly.",
} as const;
