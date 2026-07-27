// podemos computar la respuesta para no tener 2 handlerChange  para que autoidentifique el codigo
/// ... con el spread estamos copiando el valor de numeros para no perder numero 1 o 2  al modificarlos
export const operaciones = (numeros, setNumeros) => {
  //con esto destructuramos el state de numeros
  const { numero1, numero2 } = numeros;

  const handleChange = (e) => {
    setNumeros({
      ...numeros,
      [e.target.name]: parseFloat(e.target.value),
    });
  };
  const suma = () => numero1 + numero2;
  const resta = () => numero1 - numero2;
  const multi = () => numero1 + numero2;
  const divi = () => numero1 + numero2;

  return { handleChange, suma, resta, multi, divi, numero1, numero2 };
};
