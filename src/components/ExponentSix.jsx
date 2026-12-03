const ExponentSix = ( {num} ) => (
  <div className="exponent-counter-container">
    <p className="exponent-label">{num}⁶</p>
    <p className="exponent-result">{num} * {num} * {num} * {num} * {num} * {num} = <span className="total">{num * num * num * num * num * num}</span></p>
  </div>
);

export default ExponentSix;