
import { useState } from "react";
import "./App.css";
import Show from "./welcome.jsx";
import Student from "./student.jsx";

function App() {
  const [c, setC] = useState(0);

  function incrementCounter() {
    setC(c + 1);
  }

  function decrementCounter() {
    setC(c - 1);
  }

  return (
    <>
      <Student name="John Doe" age={20} />
      <Student name="Jane Smith" age={22} />  

      <h1>Hello World!</h1>
      <Show />
      <h2>Counter: {c}</h2>
      <button onClick={incrementCounter}>+</button>
      <button onClick={decrementCounter}>-</button>
    </>
  );
}

export default App;
