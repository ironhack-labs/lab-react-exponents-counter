const Exponent = ({ num, exponent }) => {

    return (
        <div className='exponent-counter-container'>
            <p className='exponent-label'>
                n<sup>{exponent}</sup>
            </p>
            <p className='exponent-result'></p> 
        </div>       
    )
}

export default Exponent