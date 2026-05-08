import type { IIngredients } from "./ingredient.ts";

export interface IBurger {
  ingredients: IIngredients[];
}

export interface IBurgerIngredient {
  class: string;
}

export interface IBurgerIngredients {
  name: string;
  id: string;
}