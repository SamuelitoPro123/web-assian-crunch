import { ShieldAlert, Package, Truck, Sparkles, Star, Users } from "lucide-react";
import { Link } from "wouter";

export const PRODUCT_DATA = [
  { id: 1, name: "Pocky Matcha Green Tea", price: 65, country: "Japón", category: "Snacks", img: "/products/pocky-matcha.png", isFeatured: true },
  { id: 2, name: "Shin Ramyun Spicy Cup", price: 45, country: "Corea del Sur", category: "Snacks", img: "/products/korean-ramen.png", isFeatured: true },
  { id: 3, name: "White Rabbit Cream Candy", price: 85, country: "China", category: "Dulces", img: "/products/white-rabbit.png", isFeatured: true },
  { id: 4, name: "Brown Sugar Boba Tea Can", price: 75, country: "Tailandia", category: "Bebidas", img: "/products/boba-tea.png", isFeatured: true },
  { id: 5, name: "Spicy Tteokbokki Cup", price: 95, country: "Corea del Sur", category: "Snacks", img: "/products/tteokbokki.png", isFeatured: false },
  { id: 6, name: "Nori Seaweed Potato Chips", price: 55, country: "Japón", category: "Snacks", img: "/products/chips.png", isFeatured: false },
  { id: 7, name: "Assorted Mochi Box", price: 120, country: "Japón", category: "Dulces", img: "/products/mochi.png", isFeatured: true },
  { id: 8, name: "Hello Panda Chocolate", price: 50, country: "Japón", category: "Dulces", img: "/products/hello-panda.png", isFeatured: false },
  { id: 9, name: "Ramune Original Soda", price: 70, country: "Japón", category: "Bebidas", img: "/products/ramune.png", isFeatured: true },
  { id: 10, name: "Baked Shrimp Crackers", price: 60, country: "China", category: "Snacks", img: "/products/shrimp-crackers.png", isFeatured: false },
  { id: 11, name: "Soju Peach Flavor", price: 110, country: "Corea del Sur", category: "Bebidas", img: "/products/boba-tea.png", isFeatured: false },
  { id: 12, name: "Glico Pretz Strawberry", price: 45, country: "Japón", category: "Snacks", img: "/products/pocky-matcha.png", isFeatured: false },
];

export const formatLempiras = (amount: number) => {
  return `L. ${amount.toFixed(2)}`;
};
