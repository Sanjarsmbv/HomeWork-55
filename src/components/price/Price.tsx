import './Price.css';
import type { IPrice } from "../../types/price.ts";
import INGREDIENTS from '../../constants/ingredients.ts';

const Price = (props: IPrice) => {
  const price = props.ingredients.reduce((acc, ingredient) => {
    const thisIngredient = INGREDIENTS.filter(INGREDIENT => INGREDIENT.name === ingredient.name);

    acc += thisIngredient[0].price * ingredient.count;
    return acc;
  }, 30);

  return (
    <span className='price'>Price: {price}</span>
  );
};

export default Price;