import './Burger.css';
import type { IBurgerIngredient } from "../../types/burger.ts";

const BurgerIngredient = (props: IBurgerIngredient) => {
  return (
    <div className={props.class}></div>
  );
};

export default BurgerIngredient;