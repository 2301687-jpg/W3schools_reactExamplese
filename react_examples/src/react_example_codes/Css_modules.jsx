import styles from './Button.module.css';
function App() {
  return (
    <div>
      <button className={styles.mybutton}>
        My Button
      </button>
    </div>
  );
}

function Css_modules(){
  return (
    <App />
  )
}

export default Css_modules