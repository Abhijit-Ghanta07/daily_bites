import type { MealPlan } from "@/types/meal-plan";

export const MEAL_PLANS: MealPlan[] = [
  {
    id: "breakfast",
    name: "Breakfast",
    time: "08:00",
    note: "",
    menuItems: ["Poha", "Tea"],
  },
  {
    id: "lunch",
    name: "Lunch",
    time: "13:00",
    note: "Standard thali, no onion/garlic on request.",
    menuItems: ["Rice", "Dal", "Sabji 1", "Sabji 2", "Roti"],
  },
  {
    id: "dinner",
    name: "Dinner",
    time: "20:00",
    note: "",
    menuItems: ["Roti", "Sabji", "Dal", "Rice"],
  },
];
