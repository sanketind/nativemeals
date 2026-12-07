export type BrandImage = {
  src: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  /** True until the file is replaced with Native Meals photography. */
  placeholder: boolean;
};

/**
 * Swap a photo by replacing the file in /public/images and, if the subject
 * changes, the alt text here. Components only refer to these keys.
 */
const own = {
  credit: "Native Meals",
  sourceUrl: "",
  placeholder: false,
} as const;

export const images = {
  heroMain: {
    src: "/images/rustic-hero.png",
    alt: "Chicken curry, dal, rice, mixed vegetables, beetroot kebabs, rotis and salad spread on a dark wood table",
    ...own,
  },
  breakfast: {
    src: "/images/eggs-meal.png",
    alt: "Boiled eggs with chicken curry, rice, rotis and a cucumber salad in steel bowls",
    ...own,
  },
  vegetarian: {
    src: "/images/veggies-meal.png",
    alt: "Mixed vegetable sabzi, green dal, rice and rotis in steel bowls",
    ...own,
  },
  nonVegetarian: {
    src: "/images/chicken-meal.png",
    alt: "Chicken curry with yellow dal, rice, rotis and salad in steel bowls",
    ...own,
  },
  riceCurry: {
    src: "/images/rajma-meal.png",
    alt: "Rajma, cabbage sabzi, rice and rotis in steel bowls",
    ...own,
  },
  everyday: {
    src: "/images/beetroot-kebab.png",
    alt: "Beetroot kebabs with chickpea curry, rice, rotis and salad in steel bowls",
    ...own,
  },
  riceBowl: {
    src: "/images/rustic-hero.png",
    alt: "Chicken curry, dal, rice, mixed vegetables, beetroot kebabs, rotis and salad spread on a dark wood table",
    ...own,
  },
  planLunch: {
    src: "/images/rajma-meal.png",
    alt: "Rajma, cabbage sabzi, rice and rotis in steel bowls",
    ...own,
  },
  planDinner: {
    src: "/images/chicken-meal.png",
    alt: "Chicken curry with yellow dal, rice, rotis and salad in steel bowls",
    ...own,
  },
  planEveryday: {
    src: "/images/beetroot-kebab.png",
    alt: "Beetroot kebabs with chickpea curry, rice, rotis and salad in steel bowls",
    ...own,
  },
  dayBreakfast: {
    src: "/images/eggs-meal.png",
    alt: "Boiled eggs with chicken curry, rice, rotis and a cucumber salad",
    ...own,
  },
  dayLunch: {
    src: "/images/veggies-meal.png",
    alt: "Mixed vegetable sabzi, green dal, rice and rotis",
    ...own,
  },
  dayDinner: {
    src: "/images/chicken-meal.png",
    alt: "Chicken curry with yellow dal, rice, rotis and salad in steel bowls",
    ...own,
  },
} satisfies Record<string, BrandImage>;

export type ImageId = keyof typeof images;

export function getImage(id: string): BrandImage | undefined {
  if (id in images) return images[id as ImageId];
  return undefined;
}
