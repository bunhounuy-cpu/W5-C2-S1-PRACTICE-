import Card from "./components/Card.jsx";
import { Data } from "./data.js";


function App() {
  return (
    <>
      <header>
        <h1>My items</h1>
      </header>
      <div className="cards-view">
        <div className="cards-grid">
          {Data.map((c, index) => (<Card key={index} card={c}/>))}
        </div>
      </div>
    </>
  );
}

export default App;
