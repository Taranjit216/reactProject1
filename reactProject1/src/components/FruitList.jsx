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
   return (
      <>
      <h2>Practice: useState with array - Fruits</h2>
      <input type='text' value={fruits} onchange = {(e)=>{ storeFruits([ fruits... , e.target.value])}}
      <ul>
         {fruits.map( (fruit, index) =>
            <li key={index}>{fruit}</li>
         )}
      </ul>   
      </>
   )
}
export default Fruits;