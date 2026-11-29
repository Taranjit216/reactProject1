/*Now it's your turn. Create a new file called StudentDetails.jsx.

Requirements:
1. Import useState.
2. Create an object state named student.
3. Store these properties:
   - name: "Taran"
   - age: 25
   - course: "React"
   - city: "Ludhiana"
4. Display all four properties in JSX.
5. Create a function named changeCourse.
6. When clicked, change the course from "React" to "JavaScript".
7. Use the spread operator so the other properties remain unchanged.
8. Add a button labelled Change Course*/

import {useState} from 'react';

export function StudentDetails(){
    const [details, updateDetails] = useState({name: "Taran", age: 25, course: "React", city: "Ludhiana"});

    let changeCourse = () => { updateDetails({ ...details, course: "JavaScript" }) }

    return (<div> <h2>lesson 5.2: useState with objects </h2>
        <p> Name: {details.name} </p>
        <p> Age: {details.age} </p>
        <p> Course: {details.course} </p>
        <p> City: {details.city} </p>
        <button onClick={changeCourse}>Change Course</button>
        <button onClick={ () => {updateDetails({ name: "Tara", age: 27, course: "Math", city: "Chandigarh" })} }>Reset Details</button>
     </div>)
}
