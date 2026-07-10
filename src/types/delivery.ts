export type MealType = "Breakfast" | "Lunch" | "Dinner";

export type DeliveryStatus =
  | "Scheduled"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export type Delivery = {
  id: string;
  customerId: string;
  customerName: string;
  address: string;
  plan: string;
  mealType: MealType;
  date: string;
  time: string;
  status: DeliveryStatus;
};
