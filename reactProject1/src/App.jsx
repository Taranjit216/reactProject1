import Sub from './components/Student';
import { Name, Section } from './components/Student.jsx';
import './App.css'

function App() {
  return (
    <div>
      <Name/>
      <Section/>
      <Sub English="English" Math="Math" Science="Science"/>
    </div>
  )
}

 
export default App
