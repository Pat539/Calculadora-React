import React from 'react'
import PropTypes from 'prop-types'

const Resultado = ({operacion, calculo}) => {
  return (
    <div>
        <br/>
     <span> {operacion}: {calculo} </span>
    </div>
  )
}

Resultado.propTypes = {
    operacion: PropTypes.string,
    calculo: PropTypes.func,
}

export default Resultado

