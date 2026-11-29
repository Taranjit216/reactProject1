import { useState } from "react";

export default function Greeting(){

    const [name, setName] = useState("Taran");

    function resetName(){
        return setName("Taran");
    }

    return ( <>
        <h3>Hello, {name}!</h3>
        <button onClick={() => setName("Rahul")}>Change Name</button>
        <button onClick={resetName}>Reset Name</button>
    </> )
}