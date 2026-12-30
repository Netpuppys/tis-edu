import { pageMetadata } from "@/lib/seo";
import FoodAndNutritionClient from "./FoodAndNutritionClient";

export const metadata = pageMetadata({
  title: "Food & Nutrition",
  description:
    "Explore the nutritious dining and food programme for boarding students at Tulas International School, a CBSE boarding school in Dehradun.",
  path: "/boarding-life/food-and-nutrition/",
});

export default function FoodAndNutritionPage() {
  return <FoodAndNutritionClient />;
}
