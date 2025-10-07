import { createRoot } from 'react-dom/client'

function Car({color}) {
  return (
    <h2>My car is {color}!</h2>
  );
}

function Destructing_Props () {
  return (
    <Car brand="Ford" model="Mustang" color="red" year={1969} />
  )
}

export default Destructing_Props