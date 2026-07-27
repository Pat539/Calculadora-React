import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Resultado from './Resultado';
import { operaciones } from '../helpers/Operaciones';


/* el operador spread ...   : "Saca todo lo que hay dentro y cópialo aquí
   const frutas = ['Manzana', 'Pera'] y haces console.log(...frutas); 
   es como si fuera: console.log('Manzana', 'Pera');
*/
/* const [valor, setValor] = useState(valorInicial);
      valor or numero → obtiene (GET) el valor actual del estado.
      setValor or set numero → cambia (SET) el valor del estado 
*/
const NumberInput = () => {
  /* const [valor, setValor] = useState(valorInicial); */
    const [numeros, setNumeros] = useState({
    numero1: 10,
    numero2: 0,
  });

/*  const handleChange =(e) => {
    //mandamos un nuev estado que es Numero1 = al evento.target.value
    //setNumeros({numero1: e.target.value, numero2: e.target.value});
    setNumeros({
      numero1: parseFloat( e.target.value),
      numero2: numero2,
    });
    }    

      const handleChange2 =(e) => {
    //mandamos un nuev estado que es Numero1 = al evento.target.value
    //setNumeros({numero1: e.target.value, numero2: e.target.value});
    setNumeros({
      numero1: numero1,
      numero2: parseFloat( e.target.value),
      
    });
    }  */

  const {handleChange, suma, resta, multi, divi, numero1, numero2 } = operaciones(numeros, setNumeros);

  
  return (
    <>
        <label className='mx-2'> {/*{name}: */}
           {/* el value que tiene el input = numeros es el estado */}
           Numero 1: {""}
          <input name="numero1" value={numero1} onChange={handleChange} type="number"></input> 
        </label>
        <label className='mx-2'> 
           {/* el value que tiene el input = numeros es el estado */}
            Numero 2: {""}
          <input name="numero2" value={numero2} onChange={handleChange} type="number"></input> 
        </label>

         <Resultado operacion="Suma" calculo={suma()}></Resultado>
          <Resultado operacion="Resta" calculo={resta()}></Resultado>
          <Resultado operacion="Multiplicacion" calculo={multi()}></Resultado>
          <Resultado operacion="Division" calculo={divi()}></Resultado>
    </> 
  )
}

NumberInput.propTypes = {
    name: PropTypes.string
}

export default NumberInput
