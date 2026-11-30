/*
Add editIndex state
[ ] Add editFruit state
[ ] Create startEditing() function
[ ] Add Update button inside map()
[ ] Display input using conditional rendering
[ ] Create saveEdit() function
[ ] Add Save button
[ ] Add Cancel button
*/
/*
Create a new file:

src/components/UpdateFruit.jsx

Your requirements:
1. Import useState from React.
2. Create an array state named fruits.
3. Add Apple, Banana, Mango and Orange as initial values.
4. Display all fruits using .map().
5. Add a button called Update Mango.
6. When clicked, change Mango to Grapes.
7. Keep all other fruits unchanged.
*/

/* lesson 5.5: update an existing array
Create a new file:

src/components/UpdateFruit.jsx

Your requirements:
1. Import useState from React.
2. Create an array state named fruits.
3. Add Apple, Banana, Mango and Orange as initial values.
4. Display all fruits using .map().
5. Add a button called Update Mango.
6. When clicked, change Mango to Grapes.
7. Keep all other fruits unchanged. */
import { useState } from 'react';

export default function UpdateFruit(){

    const [fruits, setFruits] = useState(['Apple', 'Banana', 'Mango', 'Orange']);

    const [editIndex, setEditIndex] = useState(null);
    const [editFruit, setEditFruit] = useState("");

    function updateMango(){
        setFruits(
            fruits.map( fruit => fruit === 'Mango'? 'Grapes' : fruit)
        )
    }
    function startEditing(index, fruit){
        setEditIndex(index); // Index of Mango
        setEditFruit(fruit);
    }
    function saveEdit(){
        if(!editFruit.trim()){return ;}
        setFruits(fruits.map((fruit, index) => (
            editIndex === index? editFruit.trim() : fruit
        )));
        
        setEditIndex(null);
        setEditFruit("");        
    }
    function cancelUpdate(){
        setEditIndex(null);
        setEditFruit("");
    }

    return (
        <div>
            <h2>lesson 5.5: update an existing array</h2>
            <ul>
                {fruits.map((fruit, index)=>(
                    <li key={index}>
                        {editIndex === index ? <>
                            <input type="text" value={editFruit} onChange={(e)=>setEditFruit(e.target.value)} />
                            <button onClick={saveEdit}>Save</button>
                            <button onClick={cancelUpdate}>Cancel</button>
                        </>:
                        <>
                        {fruit}
                        <button onClick={()=>(startEditing(index, fruit))}>Update</button>
                        </>}
                    </li>     
                ))}
            </ul>
           
        </div>
    )
}

