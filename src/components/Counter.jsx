const Counter = ( {num, onIncrement, onDecrement}) => {
  return (
    <div className="counter-container">
      <p className="counter-value">{num}</p>
      <button className="counter-button" onClick={onDecrement}>-</button>
      <button className="counter-button" onClick={onIncrement}>+</button>
    </div>
  );
};

export default Counter;
