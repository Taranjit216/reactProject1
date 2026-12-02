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
    const [editName, setEditedName] = useState('');
    const [editAge, setEditedAge] = useState('');
    const [editCourse, setEditedCourse] = useState('');

    function startEditing(student){
        setNewStudentID(student.id);
        setEditedName(student.name);
        setEditedAge(String(student.age));
        setEditedCourse(student.course);
    }
    function updateStudent(id){
        const age = Number(editAge);

    if(!editName.trim() || !editAge || !editCourse.trim() || !Number.isInteger(age) || age <= 0)
            {return ;}

    setStudents(students.map(student=>
    (student.id === id? {...student, name: editName.trim(), age: age, course: editCourse.trim()}
    : student)
    )
    )
    
    Close();
    }
    function Close(){
        setNewStudentID('');
        setEditedName('');
        setEditedAge('');
        setEditedCourse('')
    }
    const [searchTerm, setSearchTerm] = useState('');
    const filteredStudents = students.filter((student) => student.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const [sortby, setSortby] = useState('');
    const sortedStudents = [...filteredStudents].sort((a,b)=>{ 
        if(sortby==='name') return a.name.localeCompare(b.name);
        if(sortby==='age') return a.age - b.age;
        return 0;
    }
    );

    return( <>
        <h2>Student Management</h2>
        <input type='text' placeholder='....search by Name' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}/>
        <button onClick={()=>setSortby('none')}>original</button>
        <button onClick={()=>setSortby('name')}>Sort by Name</button>
        <button onClick={()=>setSortby('age')}>Sort by Age</button>
        {filteredStudents.length === 0 && (<p>No students found.</p>)}
        <ul>
            {sortedStudents.map(
                (student)=>(
                <li key={student.id}>
                    <h3>{student.name}</h3>
                    <p>Age: {student.age}</p>
                    <p>Course: {student.course}</p>

                    <button onClick={()=>deleteStudent(student.id)}>Delete</button>
                    <button onClick={()=>startEditing(student)}>Update</button>
                    {
                        newStudentID === student.id && (
                            <div>
                                <input type='text' placeholder='Enter Student Name' value={editName} onChange={(e)=>setEditedName(e.target.value)}/>
                                <input type='number' placeholder='Enter Student Age' value={editAge} onChange={(e)=>setEditedAge(e.target.value)}/>
                                <input type='text' placeholder='Enter Student Course' value={editCourse} onChange={(e)=>setEditedCourse(e.target.value)}/>  
                                <button onClick={()=>updateStudent(student.id)}> Save </button>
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