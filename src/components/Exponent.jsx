function Exponent( {num, exponent}) {

  const numbers = []

  for (let i = 0; i < exponent; i++) {
    numbers.push(num)
  }

  return (
    <div className="exponent-counter-container">
      <p className="exponent-label">{num} <sup>{exponent}</sup></p>
      <p className="exponent-result">{numbers.join(" * ")} = <span className="total">{num ** exponent}</span></p>
    </div>
  )
}

export default Exponent