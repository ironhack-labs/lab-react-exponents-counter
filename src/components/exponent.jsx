function Exponent({num, exponent}){
    const resultado = num ** exponent
    const textoMultiplicacion = Array(exponent).fill(num).join('*')

    return (
        <div className="exponent-counter-container">
            <p className="exponent-label">{num}<sup>{exponent}</sup></p>
            <p className="exponent-result">{textoMultiplicacion} = <span className="total">{resultado}</span></p>
  </div>
    )
}

export default Exponent