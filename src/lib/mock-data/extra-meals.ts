import { TODAY_DATE } from "@/lib/mock-data/deliveries";
import type { ExtraMeal } from "@/types/extra-meal";

export const EXTRA_MEALS: ExtraMeal[] = [
  {
    id: "extra1",
    customerId: "3",
    customerName: "Meera Iyer",
    mealType: "Breakfast",
    price: 40,
    date: TODAY_DATE,
  },
  {
    id: "extra2",
    customerId: "6",
    customerName: "Rahul Verma",
    mealType: "Lunch",
    price: 70,
    date: TODAY_DATE,
  },
];
