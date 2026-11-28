export function Name(){
return <p>name is taranjit</p>
}

export function Section(){
return <p>section is C</p>
}

function Subjects({English, Math, Science}) {
return <p>subjects are {English}, {Math}, and {Science}</p>
}

export function Course(props){
    return <div> {props.name} " _ Age " {props.age} " _ Course " {props.course}  </div>
}

//Taran — Age 25 — Course React
//Rahul — Age 22 — Course JavaScript
//Aman — Age 24 — Course Python

export default Subjects;