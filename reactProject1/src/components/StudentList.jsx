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

    function saveStudent(){
        if(!newName.trim() || !newAge.trim() || !newCourse.trim() || !Number.isInteger(Number(newAge.trim())) || Number(newAge.trim()) <= 0)
            {return ;}

        const newStudent = {
            id: Date.now(),
            name: newName.trim(),
            age: Number(newAge),
            course: newCourse.trim()
        };

        setStudents([...students, newStudent]);
        setNewName('');
        setNewAge('');
        setNewCourse('');
    }
    function deleteStudent(id){
        setStudents(students.filter(student=>student.id !== id));
    }

    const [newStudentID, setNewStudentID] = useState("");

    function updateStudent(oldID, oldName, oldAge, oldCourse){

        const id=oldID;
        const name=oldName;
        const age=oldAge;
        const course=oldCourse;

          if(newName.trim()){

            setStudents(students.filter(student=>student.id !== id));

            const newStudent = {
            id: id,
            name: newName.trim(),
            age: age,
            course: course
            };
            setStudents([...students, newStudent]);

          }
          if(newAge.trim() || Number.isInteger(Number(newAge.trim())) || !Number(newAge.trim()) <= 0){

            setStudents(students.filter(student=>student.id !== id));

            const newStudent = {
            id: id,
            name: name,
            age: Number(newAge),
            course: course
            };
            setStudents([...students, newStudent]);

          }
          if(newCourse.trim()){

            setStudents(students.filter(student=>student.id !== id));

            const newStudent = {
            id: id,
            name: name,
            age: age,
            course: newCourse.trim()
            };
            setStudents([...students, newStudent]);

          }

        setNewName('');
        setNewAge('');
        setNewCourse('');
    }
    function Close(){
        setNewStudentID('');
        setNewName('');
        setNewAge('');
        setNewCourse('')
    }

    return( <>
        <h2>Student Management</h2>
        <ul>
            {students.map(
                (student)=>(
                <li key={student.id}>
                    <h3>{student.name}</h3>
                    <p>Age: {student.age}</p>
                    <p>Course: {student.course}</p>

                    <button onClick={()=>deleteStudent(student.id)}>Delete</button>
                    <button onClick={()=>setNewStudentID(student.id)}>Update</button>
                    {
                        newStudentID === student.id && (
                            <div>
                                <input type='text' placeholder='Enter Student Name' value={newName} onChange={(e)=>setNewName(e.target.value)}/>
                                <input type='number' placeholder='Enter Student Age' value={newAge} onChange={(e)=>setNewAge(e.target.value)}/>
                                <input type='text' placeholder='Enter Student Course' value={newCourse} onChange={(e)=>setNewCourse(e.target.value)}/>  
                                <button onClick={()=>updateStudent(student.id, student.name, student.age, student.course)}> Update </button>
                                <button onClick={Close}> Close </button>
                            </div>
                        )
                    }

                </li>)
            )}
        </ul>

        <input type='text' placeholder='Enter Student Name' value={newName} onChange={(e)=>setNewName(e.target.value)}/>
        <input type='number' placeholder='Enter Student Age' value={newAge} onChange={(e)=>setNewAge(e.target.value)}/>
        <input type='text' placeholder='Enter Student Course' value={newCourse} onChange={(e)=>setNewCourse(e.target.value)}/>  

            <button onClick={saveStudent}>Add Student</button>
    </>)
}