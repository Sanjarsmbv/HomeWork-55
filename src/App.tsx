import { useState, type MouseEvent } from "react";
import Price from "./components/price/Price.tsx";
import Burger from "./components/burger/Burger.tsx";
import IngredientList from "./components/ingredients/IngredientList.tsx";
import './App.css';

import type { IIngredients } from "./types/ingredient.ts";

const App = () => {
  const [ingredients, setIngredients] = useState<IIngredients[]>([
    {name: 'Bacon', count: 0},
    {name: 'Cheese', count: 0},
    {name: 'Meat', count: 0},
    {name: 'Salad', count: 0}
  ]);

  const addIngredient = (event: MouseEvent<HTMLDivElement>) => {
    const name = event.currentTarget.dataset.name;

    setIngredients(prevState => prevState.map(ingredient => {
      return ingredient.name === name ? {
        ...ingredient,
        count: ingredient.count + 1
      } : ingredient
    }));
  };

  const deleteIngredient = (event: MouseEvent<HTMLDivElement>) => {
    const name = event.currentTarget.dataset.name;

    setIngredients(prevState => prevState.map(ingredient => {
      return (ingredient.name === name && ingredient.count > 0) ? {
        ...ingredient,
        count: ingredient.count - 1
      } : ingredient
    }));
  };

  return (
    <div className='page'>
      <div className='block'>
        <h2 className='block-title'>Ingredients</h2>
        <IngredientList ingredients={ingredients} addIngredient={addIngredient} deleteIngredient={deleteIngredient}/>
      </div>
      <div className='block'>
        <h2 className='block-title'>Burger</h2>
        <Burger ingredients={ingredients}/>
        <Price ingredients={ingredients}/>
      </div>
    </div>
  );
}

export default App;
