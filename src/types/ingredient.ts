import type { MouseEventHandler } from "react";

export interface Ingredient {
  name: string;
  price: number;
  image: string;
}

export interface IIngredients {
  name: string;
  count: number;
}

export interface IIngredientBtn {
  image: string;
  name: string;
  count: number;
  addIngredient: MouseEventHandler;
  deleteIngredient: MouseEventHandler;
  data: string;
}

export interface IIngredientList {
  addIngredient: MouseEventHandler;
  deleteIngredient: MouseEventHandler;
  ingredients: IIngredients[];
}