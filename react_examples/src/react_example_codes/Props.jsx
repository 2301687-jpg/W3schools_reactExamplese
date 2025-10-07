import { createRoot } from 'react-dom/client'

function Car(props) {
  return (
    <h2>I am a {props.color} Car!</h2>
  );
}

function Props () {
  return (
    <Car />
  )
}

export default Props