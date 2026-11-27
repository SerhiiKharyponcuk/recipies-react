import recipes from './data/recipes.json';
import {Alertt} from './components/alert/Alert.jsx';
import { RecipeList } from './components/recipe_list/RecipeList.jsx';
import {Form} from './components/form/Form.jsx';
import {Counter} from './components/counter/Counter.jsx';
const hedingStyle = {
  color: 'blue',
  fontSize: '24px',
}
export const App = () => {
    const params = new URLSearchParams(window.location.search);
    const calories = params.get('calories') || "";
    // const time = params.get('time');
    const caloriesFilter = () => {
        return recipes.filter((recipe) => recipe.calories <= calories);
    }
    const handleFilter = (e) => {
      params.set('calories', e.target.value);
      window.location.search = params.toString();
      console.log(params.toString());
        }
  return (
    <>
    <Form/>
    <Counter/>
    <Alertt message="Filtering by calories..." status="info"/>
    <Alertt message="No recipes found." status="warning"/>
    <Alertt message="Recipes filtered successfully." status="success"/>
    <Alertt message="An error occurred while filtering recipes." status="error"/>
    <RecipeList recipes={caloriesFilter()} />
    <ul>
        {/* <li>
            <button onClick={timeFilter}>Filter by Time</button>
        </li> */}
        <li>
            {/* <button onClick={() => handleFilter()}>Filter by Calories</button> */}
            <select onChange={handleFilter}>
              <option value="">All</option>
            {recipes.map((recipe, index) => (
                <option key={index} value={recipe.calories}>{recipe.calories}</option>
            ))}
            </select>
        </li>
    </ul>
    </      >
  )
}
