import {useState} from 'react';

export default function StudentList(){
    
    const [students, setStudents] = useState([
        {id: 1, name: 'Tara', age: 20, course: 'react'},
        {id: 2, name: 'Arun', age: 21, course: 'next'},
        {id: 3, name: 'Karan', age: 19, course: 'node'},
        {id: 4, name: 'Raman', age: 20, course: 'tailwind'}
    ]);

    const [newName, setNewName] = useState('');
    const [newAge, setNewAge] = useState('');
    const [newCourse, setNewCourse] = useState('');

    return( <>
        <h2>Student Management</h2>
        <ul>
            {students.map(
                (student)=>(
                <li key={student.id}>
                    <h3>{student.name}</h3>
                    <p>Age: {student.age}</p>
                    <p>Course: {student.course}</p>
                </li>)
            )}
        </ul>
            
        <input type='text' placeholder='Enter Student Name' value='newName' onchange={(e)=>setNewName(e.target.value)}/>
        <input type='text' placeholder='Enter Student Age' value='newAge' onchange={(e)=>setNewAge(e.target.value)}/>
        <input type='text' placeholder='Enter Student Course' value='newCourse' onchange={(e)=>setNewCourse(e.target.value)}/>  

    </>)
}