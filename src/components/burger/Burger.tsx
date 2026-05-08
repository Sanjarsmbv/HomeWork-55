import './Burger.css';
import type { IBurger, IBurgerIngredients } from "../../types/burger.ts";
import BurgerIngredient from "./BurgerIngredient.tsx";

const Burger = (props: IBurger) => {
  const burgerIngredients: IBurgerIngredients[] = [];

  props.ingredients.forEach(ingredient => {
    for (let i = 0; i < ingredient.count; i++) {
      burgerIngredients.push({ name: ingredient.name, id: crypto.randomUUID() });
    }
  });

  return (
    <div className="Burger">
      <div className="BreadTop">
        <div className="Seeds1"></div>
        <div className="Seeds2"></div>
      </div>
      {burgerIngredients.map((ingredient) => (
        <BurgerIngredient key={ingredient.id} class={ingredient.name}/>
      ))}
      <div className="BreadBottom"></div>
    </div>
  );
};

export default Burger;