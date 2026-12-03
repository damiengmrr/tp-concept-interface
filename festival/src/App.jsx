import { useState } from "react";
import concerts from "./concerts.js";
import "./App.css";

function App() {
  const [jour, setJour] = useState("Samedi");
  const [page, setPage] = useState("Programme");
  const [selection, setSelection] = useState([]);

  function ajouter(concert) {
    setSelection([...selection, concert]);
  }

  function retirer(concert) {
    setSelection(selection.filter(c => c.id !== concert.id));
  }

  let liste = [];

  if (page === "Programme") {
    for (let concert of concerts) {
      if (concert.jour === jour) {
        liste.push(concert);
      }
    }
  } else {
    liste = selection;
  }

  return (
    <div className="app">
      <header>
        <h1>Festival</h1>

        <div className="btn-header">
          <button
            className={page === "Programme" ? "actif" : ""}
            onClick={() => setPage("Programme")}>
            Programme
          </button>

          <button
            className={page === "Ma sélection" ? "actif" : ""}
            onClick={() => setPage("Ma sélection")}>
            Ma sélection ({selection.length})
          </button>
        </div>
      </header>

      <main>
        {page === "Programme" && (
          <div className="jours">
            <button
              className={jour === "Samedi" ? "actif" : ""}
              onClick={() => setJour("Samedi")}>
              Samedi
            </button>

            <button
              className={jour === "Dimanche" ? "actif" : ""}
              onClick={() => setJour("Dimanche")}>
              Dimanche
            </button>
          </div>
        )}

        {liste.map(concert => (
          <section key={concert.id} className={concert.scene}>
            <div className="date">
              <p>{concert.jour}</p>
              <p>{concert.horaire}</p>
            </div>

            <div className="contenu">
              <div>
                <h3>{concert.artiste}</h3>
                <p>{concert.style}</p>
                <p className="scene">Scène {concert.scene}</p>
              </div>

              {selection.includes(concert) ? (
                <button className="actif"
                  onClick={() => retirer(concert)}>
                  Retirer
                </button>
              ) : (
                <button onClick={() => ajouter(concert)}>
                  Ajouter
                </button>
              )}
            </div>
          </section>
        ))}

        {liste.length === 0 && (
          <p>Aucun concert sélectionné.</p>
        )}
      </main>
    </div>
  );
}

export default App;