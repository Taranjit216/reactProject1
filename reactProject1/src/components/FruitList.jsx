/*
Create a new file:

FruitList.jsx

Requirements:
1. Import useState from React.
2. Create an array state named fruits.
3. Add these initial values:
   - Apple
   - Banana
   - Mango
   - Orange
4. Display all fruits using .map().
5. Give every rendered item a key.
*/
import {useState} from 'react';


const Fruits = () => {

   const [fruits,storeFruits] = useState(
      ['Apple', 'Banana', 'Mango', 'Orange']
   )
   const [newFruit, setNewFruit] = useState("")

  

   function addFruit(){
      if (newFruit.trim() !== ''){
         storeFruits([...fruits, newFruit.trim()]);
         setNewFruit('');
      }
   }
   function clearAll(){
      storeFruits([]);
   }

   function removeFruit(fruitToRemove){
      storeFruits(fruits.filter(fruit => fruit !== fruitToRemove));
   }

   return (
      <>
      <h2>Practice: useState with array - Fruits</h2>
      <input type='text' value={newFruit} placeholder='Enter fruit' onChange = {(e)=>{ setNewFruit(e.target.value)}}/>
      <button onClick={addFruit}>Add Fruit</button>
      
      <ul>
         {fruits.map( (fruit, index) =>
         
            <li key={index}>{fruit}
                <button onClick= {() => removeFruit(fruit)} >delete</button>
               
            </li>
           
         )}
      </ul> 

      <button onClick={clearAll}>Clear All</button>
      </>
   )
}
export default Fruits;