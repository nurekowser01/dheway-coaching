import {
  about as defaultAbout,
  book as defaultBook,
  coaching as defaultCoaching,
  contact as defaultContact,
  credentials as defaultCredentials,
  hero as defaultHero,
  method as defaultMethod,
  packages as defaultPackages,
  site as defaultSite,
} from "@/lib/content";

export type SiteImages = {
  hero: string;
  headshot: string;
  origin: string;
  desert: string;
  executive: string;
  session: string;
  bookCover: string;
};

export type SiteContent = {
  site: {
    name: string;
    shortName: string;
    brand: string;
    tagline: string;
    email: string;
    location: string;
    description: string;
    bookUrl: string;
    scheduleUrl: string;
  };
  hero: {
    brand: string;
    eyebrow: string;
    headline: string;
    support: string;
  };
  credentials: string[];
  about: {
    whoIAm: { title: string; paragraphs: string[] };
    whyIDoIt: { title: string; paragraphs: string[] };
    workWithMe: { title: string; paragraphs: string[] };
  };
  method: {
    intro: string;
    whatIDo: { title: string; body: string; disciplines: string };
    howIDoIt: {
      title: string;
      intro: string;
      dna: { title: string; detail: string; image: string }[];
    };
    livingBestLife: {
      eyebrow: string;
      title: string;
      intro: string;
      areas: { title: string; image: string }[];
      framing: string;
      certification: string;
    };
    system: {
      title: string;
      intro: string;
      pillars: { name: string; image: string; alt: string; body: string }[];
    };
  };
  packages: {
    sessions: number;
    price: string;
    framing: string;
    perSession: string;
    savings: string;
    stripe: string;
  }[];
  coaching: {
    individual: {
      label: string;
      title: string;
      body: string;
      promoNote: string;
      extra: string;
    };
    executive: {
      label: string;
      title: string;
      body: string;
      points: string[];
    };
    discovery: { title: string; body: string };
    sessionExpect: { eyebrow: string; title: string; body: string };
  };
  book: {
    title: string;
    subtitle: string;
    body: string;
    note: string;
  };
  contact: {
    title: string;
    body: string;
  };
  images: SiteImages;
};

export function getDefaultSiteContent(): SiteContent {
  return {
    site: {
      name: defaultSite.name,
      shortName: defaultSite.shortName,
      brand: defaultSite.brand,
      tagline: defaultSite.tagline,
      email: defaultSite.email,
      location: defaultSite.location,
      description: defaultSite.description,
      bookUrl: defaultSite.bookUrl,
      scheduleUrl: defaultSite.scheduleUrl,
    },
    hero: { ...defaultHero },
    credentials: [...defaultCredentials],
    about: {
      whoIAm: {
        title: defaultAbout.whoIAm.title,
        paragraphs: [...defaultAbout.whoIAm.paragraphs],
      },
      whyIDoIt: {
        title: defaultAbout.whyIDoIt.title,
        paragraphs: [...defaultAbout.whyIDoIt.paragraphs],
      },
      workWithMe: {
        title: defaultAbout.workWithMe.title,
        paragraphs: [...defaultAbout.workWithMe.paragraphs],
      },
    },
    method: {
      intro:
        "A multidisciplinary coaching system developed through years of practice, research, and teaching — copyrighted in 2020.",
      whatIDo: { ...defaultMethod.whatIDo },
      howIDoIt: {
        title: defaultMethod.howIDoIt.title,
        intro: defaultMethod.howIDoIt.intro,
        dna: defaultMethod.howIDoIt.dna.map((item) => ({ ...item })),
      },
      livingBestLife: {
        ...defaultMethod.livingBestLife,
        areas: defaultMethod.livingBestLife.areas.map((area) => ({ ...area })),
      },
      system: {
        title: defaultMethod.system.title,
        intro: defaultMethod.system.intro,
        pillars: defaultMethod.system.pillars.map((pillar) => ({ ...pillar })),
      },
    },
    packages: defaultPackages.map((pkg) => ({ ...pkg })),
    coaching: {
      individual: { ...defaultCoaching.individual },
      executive: {
        ...defaultCoaching.executive,
        points: [...defaultCoaching.executive.points],
      },
      discovery: { ...defaultCoaching.discovery },
      sessionExpect: { ...defaultCoaching.sessionExpect },
    },
    book: { ...defaultBook },
    contact: { ...defaultContact },
    images: {
      hero: "/images/climb.jpg",
      headshot: "/images/headshot.jpg",
      origin: "/images/desert.jpg",
      desert: "/images/desert.jpg",
      executive: "/images/executive.jpg",
      session: "/images/climb.jpg",
      bookCover: "/images/book-cover.jpg",
    },
  };
}
