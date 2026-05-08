import baconImage from '../assets/baconImage.jpg';
import cheeseImage from '../assets/cheeseImage.jpg';
import cutletImage from '../assets/cutletImage.jpg';
import saladImage from '../assets/saladImage.jpg';
import type { Ingredient } from "../types/ingredient.ts";

const INGREDIENTS: Ingredient[] = [
  { name: 'Bacon', price: 60, image: baconImage },
  { name: 'Cheese', price: 50, image: cheeseImage },
  { name: 'Meat', price: 80, image: cutletImage },
  { name: 'Salad', price: 10, image: saladImage }
];

export default INGREDIENTS;
