function Exponent({ num, exponent }) {
  let operation = ""

  for(let i = 0; i < exponent; i++){
    if(i === exponent -1){
      operation += num
    }else{
      operation += num + " * "
    }
  }
  return (
    <div className="exponent-counter-container">
      <p className="exponent-label">
        {num}<sup>{exponent}</sup>
      </p>

      <p className="exponent-result">
        {operation} = <span className="total">{num ** exponent}</span>
      </p>
    </div>
  )
}

export default Exponent