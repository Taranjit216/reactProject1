import Sub from './components/Student';
import { Name, Section, Course } from './components/Student.jsx';
import {Product} from './components/Product.jsx';
import CounterApp from './components/Counter';
import Greet from './components/Greeting'
import {StudentDetails} from './components/StudentDetails';
import Fruits from './components/FruitList.jsx';
import UpdateFruit from './components/UpdateFruit.jsx';
import StudentManagement from './components/StudentList.jsx';
import './App.css'

function App() {

  function Properties(props){
    return <p> {props.dev} </p>;
  }

  return (
    <>
    <div>
      <h1>Practice Quesiton 1</h1>
      <Name/>
      <Section/>
      <Sub English="English" Math="Math" Science="Science"/>
      <Properties dev="Taran"/>
      <br/>
    </div> 
    <div>
      <h1>Practice Quesiton 2</h1>
      <Course name="Taran" age="25" course="React"/>
      <Course name="Rahul" age="22" course="JavaScript"/>
      <Course name="Aman" age="24" course="Python"/>
    </div>  
    <div>
      <br/>
      <Product name= "Pencil" price={10} category="utensil"/>
    </div>
    <div>
      <br/>
      <CounterApp/>
    </div> 
    <div>
      <br/>
      <h1>Lesson 4.2: useState</h1>
      <Greet/>
    </div>
    <div>
      <br/>
        <StudentDetails/>
    </div>
    <div>
      <br/>
        <Fruits/>
      <br/>
        <UpdateFruit/>
      <br/>
        <StudentManagement/>
    </div>

    </>
  )
}

 
export default App
