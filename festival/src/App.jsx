
import "./App.css";

function App() {
  return (
    <div className="app">
      <header>
        <h1>Festival</h1>
        <div className="btn-header">
        <button>Programme</button>
        <button>Ma sélection</button>
        </div>
      </header>

        


      <main>
        <h2>Programme</h2>

        <div className="jours">
          <button>Samedi</button>
          <button>Dimanche</button>
        </div>

        <section>
          <h3>Lune Rouge</h3>
          <p>Indie</p>
          <p>15h00 - 16h00</p>
          <p>Scène Atlas</p>
          <button>Ajouter</button>
        </section>
      </main>
    </div>
  );
}

export default App;
