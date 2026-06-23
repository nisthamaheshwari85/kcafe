export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "fast_food" | "pizza" | "italian" | "korean" | "dessert" | "beverages";
  emoji: string;
  bestseller?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  href?: string;
}