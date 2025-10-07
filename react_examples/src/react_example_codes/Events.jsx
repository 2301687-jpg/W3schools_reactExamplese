import { createRoot } from 'react-dom/client'

function Football() {
  const shoot = () => {
    alert("Great Shot!");
  }

  return (
    <button onClick={shoot}>Take the shot!</button>
  );
}

function Events () {
  return (
    <Football />
  )
}

export default Events