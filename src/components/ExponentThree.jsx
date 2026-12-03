const ExponentThree = ( {num} ) => (
   <div className="exponent-counter-container">
    <p className="exponent-label">{num}³</p>
    <p className="exponent-result">{num} * {num} * {num} = <span className="total">{num * num * num}</span></p>
  </div>
);

export default ExponentThree;