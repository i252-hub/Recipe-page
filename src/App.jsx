import { useState } from 'react'
import Omelette from './assets/image-omelette.jpeg';
import './App.css'

function App() {


  return (
    <>
     <section className='recipe-page'>
      <div className='recipe-wrapper'>
      <div className='recipe-image'>
        <div className='omelette-container'>
          <img src={Omelette} className='omelette' alt='recipe image'/>
        </div>
        
        <h1>Simple Omelette Recipe</h1>
        <p>An easy and quick dish, perfect for any meal. This
          classic omelette combines beaten eggs cooked to perfection,
          optionally filled with your choice of cheese, vegetables,
          or meats.
        </p>
      </div>
      <div className='recipe-preparation'>
        <h4>Preparation Time</h4>
        <ul>
          <li><span>Total:</span>Approximately 10 minutes</li>
          <li><span>Preparation:</span>5 minutes</li>
          <li><span>Cooking:</span>5 minutes</li>
        </ul>
      </div>
      <div className='recipe-ingredients'>
        <h2>Ingredients</h2>
        <ul>
          <li>2-3 large eggs</li>
          <li>Salt, to taste</li>
          <li>Pepper, to taste</li>
          <li>1 tablespoon of butter or oil</li>
          <li>Optional fillings: cheese, diced vegetables, cooked 
            meats, herbs
          </li>
        </ul>
      </div>
      <div className='recipe-instructions'>
        <h2>Instructions</h2>
        <ol>
          <li><strong>Beat the eggs:</strong>In a bowl, beat the eggs
          with a pinch of salt and pepper until they are
          well mixed. You can add a tablespoon of water and milk
          for a fluffier texture</li>
          <li><strong>Heat the pan:</strong>Place a non-stick frying pan
          over medium heat and add butter or oil.</li>
          <li><strong>Cook the omelette:</strong>Once the butter is melted
          and bubbling, pour in the eggs. Tilt the pan to ensure the eggs
          evenly coat the surface</li>
          <li><strong>Add Fillings (Optional):</strong>When the eggs begin
          to set at the edges but are still slightly runny in the middle,
          sprinkle your chosen fillings over one half of the omelette</li>
          <li><strong>Fold and Serve</strong>As the omelette continues
          to cook, carefully lift one edge and fold it over the fillings.
          Let it cook for another minute, then slide it onto a plate.</li>
          <li><strong>Enjoy:</strong>Serve hot, with additional salt and pepper
          if needed.</li>
        </ol>
      </div>
      <div className='recipe-nutrition'>
        <h2>Nutrition</h2>
        <p>The table shows nutritional values per serving without
          the additional fillings.
        </p>
        <div className='recipe-table'>
          <p>Calories</p>
          <p>277kcal</p>
        </div>
        <div className='recipe-table'>
          <p>Carbs</p>
          <p>0g</p>
        </div>
        <div className='recipe-table'>
          <p>Protein</p>
          <p>20g</p>
        </div>
        <div className='recipe-table'>
          <p>Fat</p>
          <p>22g</p>
        </div>
      </div>
      </div>
     </section>
    </>
  )
}

export default App
