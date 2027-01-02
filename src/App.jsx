import { useState } from "react";
import "./App.css";
import Counter from "./components/Counter";
import ExponentFive from "./components/ExponentFive";
import ExponentFour from "./components/ExponentFour";
import ExponentSix from "./components/ExponentSix";
import ExponentThree from "./components/ExponentThree";
import ExponentTwo from "./components/ExponentTwo";
function App() {
  const [count, setCount] = useState(0);
  const decrement = () => setCount((prevCount) => prevCount - 1);
  const increment = () => setCount((prevCount) => prevCount + 1);
  return (
    <div className="App">
      <h2>
        <em>Counter</em>
      </h2>

      <Counter count={count} decrement={decrement} increment={increment} />

      <br />
      <h2>
        <em>Exponents</em>
      </h2>

      <div className="container">
        <ExponentTwo count={count} />
        <ExponentThree count={count} />
        <ExponentFour count={count} />
        <ExponentFive count={count} />
        <ExponentSix count={count} />
      </div>
    </div>
  );
}

export default App;
