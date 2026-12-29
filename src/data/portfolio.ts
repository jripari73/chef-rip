export type Region = "Italian-inspired" | "American";
export type FoodType =
  | "Appetizer"
  | "Pasta"
  | "Seafood"
  | "Beef"
  | "Chicken"
  | "Pork";
export type Dish = {
  id: string;
  title: string;
  region: Region;
  type: FoodType;
  description: string;
  image?: string;
};

// Set to undefined to show the placeholder, or use another image path from public/.
export const featuredImage: string | undefined =
  "/chicken-parmesan-feature.jpg";
export const featuredImageAlt =
  "Chicken parmesan with pasta, green beans, and toasted bread";

// Replace the sample entries and add image paths from public/ when your photos are ready.
export const dishes: Dish[] = [
  {
    id: "chicken-parmesan",
    title: "Chicken parmesan",
    region: "Italian-inspired",
    type: "Chicken",
    description:
      "Chicken parmesan with homemade tomato sauce and fresh mozzarella, served with linguine and tomato sauce, fondant potatoes and green beans. Topped with fresh parmesan cheese.",
    image: "/chicken-parmesan-feature.jpg",
  },
  {
    id: "antipasti-1",
    title: "Burrata & heirloom tomato",
    region: "Italian-inspired",
    type: "Appetizer",
    description: "Creamy burrata, ripe tomatoes, basil, and toasted sourdough.",
  },
  {
    id: "pasta-1",
    title: "Pappardelle al ragù",
    region: "Italian-inspired",
    type: "Pasta",
    description:
      "Silky ribbons of pasta with a slow-braised ragù and Parmigiano.",
  },
  {
    id: "secondi-1",
    title: "Lemon-herb branzino",
    region: "Italian-inspired",
    type: "Seafood",
    description:
      "Roasted branzino with lemon, fresh herbs, and seasonal vegetables.",
  },
  {
    id: "american-1",
    title: "Pan seared steak",
    region: "American",
    type: "Beef",
    description:
      "A pan seared steak served with fondant potatoes and seasonal sides.",
    image: "/grilled-steak.jpg",
  },
  {
    id: "american-2",
    title: "Roasted chicken",
    region: "American",
    type: "Chicken",
    description: "Roasted chicken with herbs and seasonal sides.",
  },
  {
    id: "american-3",
    title: "Pork chops",
    region: "American",
    type: "Pork",
    description: "Seared pork chops served with seasonal sides.",
  },
];

export function filterDishes(
  items: readonly Dish[],
  region: Region | "All",
  foodType: FoodType | "All",
): Dish[] {
  return items.filter(
    (dish) =>
      (region === "All" || dish.region === region) &&
      (foodType === "All" || dish.type === foodType),
  );
}

export const services = [
  {
    number: "01",
    title: "Italian cuisine at home",
    description:
      "A thoughtfully prepared Italian-inspired menu, served in the comfort of your home.",
  },
  {
    number: "02",
    title: "American favorites",
    description:
      "Classic steak, chicken, and pork dishes, prepared fresh for an evening around the table.",
  },
];

export const sampleMenus = [
  {
    number: "01",
    cuisine: "Italian",
    title: "The Tuscan table",
    items: [
      "Burrata, heirloom tomato & basil",
      "Pappardelle with slow-braised ragù",
      "Olive oil cake & macerated berries",
    ],
  },
  {
    number: "02",
    cuisine: "Italian",
    title: "An evening on the Amalfi Coast",
    items: [
      "Citrus & shaved fennel salad",
      "Lemon ricotta ravioli with brown butter",
      "Limoncello tiramisù",
    ],
  },
  {
    number: "03",
    cuisine: "American",
    title: "The American supper",
    items: [
      "Little gem salad with herb buttermilk dressing",
      "Rosemary-grilled steak, fondant potatoes & seasonal vegetables",
      "Warm apple tart with vanilla cream",
    ],
  },
];
