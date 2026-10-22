/**
 * Copy and image paths for the Shujaa hero.
 * Edit the words here. The hero layout only reads this file.
 * A path that is not in `public` yet renders a labelled placeholder.
 */

export type UseCaseId = "agri" | "construction" | "business" | "utility";

export type HeroAsset = {
  src: string;
  label: string;
};

export type ScenePanel = {
  tag: string;
  headline: string;
  story: string;
  moment: string;
  panelIntro: string;
  closing: string;
};

export type HeroScene = {
  id: "default" | UseCaseId;
  label: string;
  /** Written into the shared enquiry state. Empty on the default scene. */
  enquiry: string;
  carAlt: string;
  panel: ScenePanel | null;
  /** Short intro used only when no use case is selected. */
  lede: string | null;
  bg: HeroAsset;
  bgMobile: HeroAsset;
  car: HeroAsset;
};

export const heroClosing = {
  line: "Whatever your journey is, it deserves a Hilux.",
  button: "See everything about the Hilux",
} as const;

export const heroLogo: HeroAsset = {
  src: "/logo-toyota-hilux.svg",
  label: "logo-toyota-hilux.svg",
};

export const heroDust = {
  back: { src: "/images/shujaa/dust.png", label: "dust.png" },
  front: { src: "/images/shujaa/dust-front.png", label: "dust-front.png" },
} as const;

const defaultPlate: HeroAsset = {
  src: "/images/herobakground.jpg",
  label: "herobakground.jpg",
};

const defaultCar: HeroAsset = {
  src: "/images/herocar.png",
  label: "herocar.png",
};

function image(file: string): HeroAsset {
  return { src: `/images/${file}`, label: file };
}

export const heroDefault: HeroScene = {
  id: "default",
  label: "The Shujaa",
  enquiry: "",
  carAlt: "Concept illustration of a Toyota Hilux, front three-quarter view. Not an official product photograph.",
  lede: "Every shujaa has somewhere to be. Early mornings, rough roads, big plans. Choose your journey and see how the Hilux fits it.",
  panel: null,
  bg: defaultPlate,
  bgMobile: defaultPlate,
  car: defaultCar,
};

export const heroUseCases: HeroScene[] = [
  {
    id: "agri",
    label: "Agriculture",
    enquiry: "Agriculture",
    carAlt: "Concept illustration of a Hilux in an agricultural setting. Not an official photograph or a confirmed configuration.",
    lede: null,
    bg: image("agriculture.jpg"),
    bgMobile: image("agriculture.jpg"),
    car: image("agrictruck.png"),
    panel: {
      tag: "For the ones who feed the nation",
      headline: "Before the sun is up, you're already working.",
      story:
        "The market doesn't wait, and neither do you. Harvest comes in on its own schedule, and the road to get it to buyers is long. You need something that starts every morning without a question.",
      moment: "Load up. Head out. Be the first one there.",
      panelIntro: "Built around the way you work the land.",
      closing: "Grow it. Haul it. Get paid for it.",
    },
  },
  {
    id: "construction",
    label: "Construction & Trade",
    enquiry: "Construction & Trade",
    carAlt: "Concept illustration of a Hilux in a construction setting. Not an official photograph or a confirmed configuration.",
    lede: null,
    bg: image("contruction.jpg"),
    bgMobile: image("contruction.jpg"),
    car: image("constructiontruck.png"),
    panel: {
      tag: "For the ones who build",
      headline: "Every structure starts with someone showing up.",
      story:
        "Tools, materials, and three sites before lunch. Your name is on every job, so being late isn't an option. You've built your reputation one project at a time, and you need a partner that keeps up.",
      moment: "From site to site, the work keeps moving.",
      panelIntro: "Made for the jobs that don't stay in one place.",
      closing: "You build the city. Let something build your day.",
    },
  },
  {
    id: "business",
    label: "Business & Distribution",
    enquiry: "Business & Distribution",
    carAlt: "Concept illustration of a Hilux in a distribution setting. Not an official photograph or a confirmed configuration.",
    lede: null,
    bg: image("business.jpg"),
    bgMobile: image("business.jpg"),
    car: image("businesstruck.png"),
    panel: {
      tag: "For the ones who keep Kenya moving",
      headline: "Your customers are waiting. Every delivery is a promise.",
      story:
        "Behind every shop shelf, every order, and every happy customer is someone who delivered on time. You've turned a small idea into a business that people depend on. The next step is to grow without slowing down.",
      moment: "Stock in. Orders out. Business on the move.",
      panelIntro: "Choose the setup that fits how you trade.",
      closing: "Grow your reach, one delivery at a time.",
    },
  },
  {
    id: "utility",
    label: "General Utility",
    enquiry: "General Utility",
    carAlt: "Concept illustration of a Hilux in everyday use. Not an official photograph or a confirmed configuration.",
    lede: null,
    bg: image("general.jpg"),
    bgMobile: image("general.jpg"),
    car: image("generaltruck.png"),
    panel: {
      tag: "For the ones who live fully",
      headline: "Monday for the work. Saturday for the escape.",
      story:
        "Your life doesn't fit into one box, so why should your vehicle? One day it's the family, the next it's the hustle, and by the weekend it's the open road and the Rift Valley at golden hour. You want one truck for all of it.",
      moment: "One truck. Every kind of day.",
      panelIntro: "Ready for whatever the week brings.",
      closing: "Work hard. Then go see the country.",
    },
  },
];

export const heroScenes: HeroScene[] = [heroDefault, ...heroUseCases];

export function sceneById(id: "default" | UseCaseId | null) {
  if (!id || id === "default") return heroDefault;
  return heroUseCases.find((scene) => scene.id === id) ?? heroDefault;
}
