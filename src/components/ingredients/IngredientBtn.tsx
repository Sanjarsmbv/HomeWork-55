import type { IIngredientBtn } from "../../types/ingredient.ts";
import './Ingredients.css';

const IngredientBtn = (
  { addIngredient, data, image, name, count, deleteIngredient }: IIngredientBtn
) => {
  return (
    <div className='ingredient-btn'>
      <div className='ingredient-btn-main' onClick={addIngredient} data-name={data}>
        <img className='ingredient-btn-image' src={image} alt={name}/>
        <span>{name}</span>
      </div>
      <div className='ingredient-btn-util'>
        <span>x{count}</span>
        <button className='ingredient-btn-delete-btn' onClick={deleteIngredient} data-name={data} type='button'>🗑</button>
      </div>
    </div>
  );
};

export default IngredientBtn;