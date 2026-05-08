import INGREDIENTS from '../../constants/ingredients.ts';
import IngredientBtn from "./IngredientBtn.tsx";
import type { IIngredientList } from "../../types/ingredient.ts";

const IngredientList = (props: IIngredientList) => {
  return (
    <div className='ingredient-list'>
      {INGREDIENTS.map((ingredient, index) => (
        <IngredientBtn
          key={ingredient.name}
          addIngredient={props.addIngredient}
          deleteIngredient={props.deleteIngredient}
          image={ingredient.image}
          name={ingredient.name}
          count={props.ingredients[index].count}
          data={ingredient.name}
        />
      ))}
    </div>
  );
};

export default IngredientList;