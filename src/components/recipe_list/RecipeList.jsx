import s from './RecipeList.module.scss';
import Card_stracture from '../card/Card_stracture.jsx';

export const RecipeList = ({ recipes }) => {
  return (
<ul>
  {recipes.map((recipe, index) => (
    <Card_stracture recipe={recipe} key={index} />
  ))}
</ul>
  )
}
