import {useState} from 'react';

export default function StudentList(){
    const [students, setStudents] = useState([
        {id: 1, name: 'Tara', age: 20, course: 'react'},
        {id: 2, name: 'Arun', age: 21, course: 'next'},
        {id: 3, name: 'Karan', age: 19, course: 'node'},
        {id: 4, name: 'Raman', age: 20, course: 'tailwind'}
    ]);
    return( <>
        <h2>Student Management</h2>
        <ul>
            {students.map(
                (student, index)=>(
                <li key={index}>
                    <h3>{student[index].name}</h3>
                    <p>Age: {student[index].age}</p>
                    <p>Course: {student[index].course}</p>
                </li>)
            )}
        </ul>    
    </>)
}