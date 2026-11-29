import {useState} from 'react';

export default function Counter(){

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    }

    const decrement = () => {
        setCount(count - 1);
    }

    const reset = ()  => {
        setCount(0);
    }

    let increaseByTwo = () => {
        setCount(count + 2);
        
    }

    //react provides previousCount, which save the previous state temporarily
    const increaseByThree = () => {
        setCount(previousCount => previousCount + 1);
        setCount(previousCount => previousCount + 1);
        setCount(previousCount =>{
            return previousCount+1;
        })
    }

    //example of not what not to do
    const increaseByFour = () => {
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);
    }

    return(
        <div>
            <h1>Lesson 4: useState - Counter App</h1>
            <h2>Count: {count}</h2>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={increaseByTwo}>Increase by Two</button>
            <button onClick={increaseByThree}>Increase by Three</button>
            <button onClick={increaseByFour}>Increase by Four</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}