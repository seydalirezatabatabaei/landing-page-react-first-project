import logo from './logo.svg';
import './App.css';
import Name from "./component/name/Name"

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p className='App-name'>
          Edited by: Seyd AliReza Tabatabaei 
        </p>
        <Name age ="60" />
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
