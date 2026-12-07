import type { ImageId } from "@/data/images";

export type Diet = "veg" | "non-veg";
export type MealType = "breakfast" | "lunch" | "dinner";
export type Availability = "available" | "coming-soon" | "to-be-confirmed";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  mealTypes: MealType[];
  diet: Diet;
  category: "breakfast" | "vegetarian" | "non-vegetarian" | "rice-curry" | "everyday";
  imageId: ImageId;
  /** Null until a price is confirmed. Never invent one. */
  price: number | null;
  availability: Availability;
  isSample: true;
};

/**
 * SAMPLE MENU. Names describe the photographs in `data/images.ts`.
 * Replace this list with the real menu before launch. Do not add dishes, prices
 * or portion sizes that have not been confirmed.
 */
export const menuItems: MenuItem[] = [
  {
    id: "eggs-chicken",
    name: "Eggs with chicken curry",
    description: "Boiled eggs with chicken curry, rice and roti.",
    mealTypes: ["breakfast"],
    diet: "non-veg",
    category: "breakfast",
    imageId: "breakfast",
    price: null,
    availability: "to-be-confirmed",
    isSample: true,
  },
  {
    id: "vegetable-plate",
    name: "Vegetable sabzi, dal and rice",
    description: "Mixed vegetables with green dal, rice and roti.",
    mealTypes: ["lunch", "dinner"],
    diet: "veg",
    category: "vegetarian",
    imageId: "vegetarian",
    price: null,
    availability: "to-be-confirmed",
    isSample: true,
  },
  {
    id: "rajma-rice",
    name: "Rajma with rice",
    description: "Rajma with a cabbage sabzi, rice and roti.",
    mealTypes: ["lunch", "dinner"],
    diet: "veg",
    category: "rice-curry",
    imageId: "riceCurry",
    price: null,
    availability: "to-be-confirmed",
    isSample: true,
  },
  {
    id: "beetroot-kebab",
    name: "Beetroot kebabs with chickpea curry",
    description: "Beetroot kebabs with chickpea curry, rice and roti.",
    mealTypes: ["lunch", "dinner"],
    diet: "veg",
    category: "everyday",
    imageId: "everyday",
    price: null,
    availability: "to-be-confirmed",
    isSample: true,
  },
  {
    id: "chicken-curry",
    name: "Chicken curry with dal and rice",
    description: "Chicken curry with yellow dal, rice and roti.",
    mealTypes: ["lunch", "dinner"],
    diet: "non-veg",
    category: "non-vegetarian",
    imageId: "nonVegetarian",
    price: null,
    availability: "to-be-confirmed",
    isSample: true,
  },
];

export const foodCategories: {
  id: string;
  label: string;
  imageId: ImageId;
  href: string;
}[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    imageId: "breakfast",
    href: "/#this-week",
  },
  {
    id: "vegetarian",
    label: "Vegetarian Meals",
    imageId: "vegetarian",
    href: "/#this-week",
  },
  {
    id: "non-vegetarian",
    label: "Non-Vegetarian Meals",
    imageId: "nonVegetarian",
    href: "/#this-week",
  },
  {
    id: "rice-curry",
    label: "Rice & Curry",
    imageId: "riceCurry",
    href: "/#this-week",
  },
  {
    id: "everyday",
    label: "Full plates",
    imageId: "vegetarian",
    href: "/#this-week",
  },
];

/** Sample "day" strip. Serving times stay null until the kitchen confirms them. */
export const dayStrip: {
  meal: string;
  itemId: string;
  /** TODO: Set a serving time such as "8:30 am" only when it is real. */
  time: string | null;
}[] = [
  { meal: "Breakfast", itemId: "eggs-chicken", time: null },
  { meal: "Lunch", itemId: "vegetable-plate", time: null },
  { meal: "Dinner", itemId: "chicken-curry", time: null },
];

export function getMenuItem(id: string) {
  return menuItems.find((item) => item.id === id);
}
