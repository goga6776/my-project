import { useState } from "react";
import "./App.css";

function App() {
  const [imageUrl, setImageUrl] = useState("/dice-1.png");
  const [current, setCurrent] = useState(0);
  const [player, setPlayer] = useState(false); // false = P1, true = P2
  const [playerOne, setPlayerOne] = useState(0);
  const [playerTwo, setPlayerTwo] = useState(0);

  function Roll() {
    const x = Math.floor(Math.random() * 6) + 1;
    setImageUrl(`/dice-${x}.png`);

    if (x === 1) {
      setCurrent(0);
      setPlayer(p => !p);
    } else {
      setCurrent(prev => prev + x);
    }
  }

  function Hold() {
    if (!player) {
      setPlayerOne(p => p + current);
    } else {
      setPlayerTwo(p => p + current);
    }
    setCurrent(0);
    setPlayer(p => !p);
  }

  return ( 
    <main className="page">
      <div className="board">

        {/* PLAYER 1 */}
        <section
          className="player yellow"
          style={{
            backgroundColor: !player
              ? "rgba(255, 255, 255, 0.6)"
              : "rgba(255, 255, 255, 0.3)",
          }}
        >
          <h2>Player 1</h2>
          <div className="score">{playerOne}</div>

          <div className="current-box">
            <span className="label">CURRENT</span>
            <span className="current-score">
              {!player ? current : 0}
            </span>
          </div>
        </section>

        <img className="dice" src={imageUrl} alt="dice" />

        {/* PLAYER 2 */}
        <section
          className="player red"
          style={{
            backgroundColor: player
              ? "rgba(255, 255, 255, 0.6)"
              : "rgba(255, 255, 255, 0.3)",
          }}
        >
          <h2>Player 2</h2>
          <div className="score">{playerTwo}</div>

          <div className="current-box">
            <span className="label">CURRENT</span>
            <span className="current-score">
              {player ? current : 0}
            </span>
          </div>
        </section>

        <button className="btn" onClick={Roll}>
          Roll
        </button>
        <button className="btn2" onClick={Hold}>
          Hold
        </button>
      </div>
    </main>
  );
}

export default App;
