import React, { useMemo, useRef, useState } from "react";
import Dice from "./components/Dice";

type Result = "win" | "lose" | "draw" | null;

const ROLL_DURATION_MS = 3000;
const ROLL_TICK_MS = 90;

function randomDice() {
  return Math.floor(Math.random() * 6) + 1;
}

export default function App() {
  const [player1Name, setPlayer1Name] = useState("Player 1");
  const [player2Name] = useState("Player 2");

  const [p1, setP1] = useState(1);
  const [p2, setP2] = useState(1);

  const [rolling, setRolling] = useState(false);
  const [result, setResult] = useState<Result>(null);

  const intervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const headerText = useMemo(() => {
    if (!result) return "World Series Of Dice";
    if (result === "draw") return "Draw! 🤝";
    if (result === "win") return "You Win! 🏆";
    return "You Lose! 😅";
  }, [result]);

  const subtitleText = useMemo(() => {
    if (rolling) return "Zarlar atılıyor…";
    if (!result) return "Butona bas ve tek el at!";
    if (result === "draw") return "Eşit geldi. Tekrar dene!";
    if (result === "win") return "Tebrikler! Bu eli sen aldın.";
    return "Bu el PC’nin. Yeniden dene!";
  }, [rolling, result]);

  const buttonLabel = useMemo(() => {
    if (rolling) return "Atılıyor…";
    if (!result) return "Zar At";
    return "Tekrar At";
  }, [rolling, result]);

  const cleanupTimers = () => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const rollOnce = () => {
    if (rolling) return;

    setResult(null);
    setRolling(true);

    intervalRef.current = window.setInterval(() => {
      setP1(randomDice());
      setP2(randomDice());
    }, ROLL_TICK_MS);

    timeoutRef.current = window.setTimeout(() => {
      cleanupTimers();

      const finalP1 = randomDice();
      const finalP2 = randomDice();

      setP1(finalP1);
      setP2(finalP2);

      if (finalP1 === finalP2) setResult("draw");
      else if (finalP1 > finalP2) setResult("win");
      else setResult("lose");

      setRolling(false);
    }, ROLL_DURATION_MS);
  };

  React.useEffect(() => {
    return () => cleanupTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <h1 className="title">{headerText}</h1>
          <p className="subtitle">{subtitleText}</p>
        </header>

        <section className="players">
          <div className="player">
            <div className="playerTop">
              <label className="playerLabel">Player 1</label>
              <input
                className="nameInput"
                value={player1Name}
                onChange={(e) => setPlayer1Name(e.target.value)}
                placeholder="Kullanıcı adın"
                maxLength={18}
                disabled={rolling}
                aria-label="Player 1 name"
              />
            </div>

            <Dice value={p1} rolling={rolling} />
            <div className="scoreLine">
              <span className="who">{player1Name || "Player 1"}</span>
              <span className="score">{p1}</span>
            </div>
          </div>

          <div className="player">
            <div className="playerTop">
              <label className="playerLabel">Player 2</label>
              <div className="fixedName" aria-label="Player 2 name">
                {player2Name} (PC)
              </div>
            </div>

            <Dice value={p2} rolling={rolling} />
            <div className="scoreLine">
              <span className="who">{player2Name} (PC)</span>
              <span className="score">{p2}</span>
            </div>
          </div>
        </section>

        <section className="actions">
          <button className="rollBtn" onClick={rollOnce} disabled={rolling}>
            <span className="btnIcon">🎲</span>
            {buttonLabel}
          </button>

          {result && !rolling && (
            <div className={`resultPill ${result}`}>
              {result === "draw" && "Berabere"}
              {result === "win" && "Kazandın"}
              {result === "lose" && "Kaybettin"}
            </div>
          )}
        </section>

        <footer className="footer">
          <span>www</span>
          <span className="dot">🎲</span>
          <span>Dice Game</span>
          <span className="dot">🎲</span>
          <span>com</span>
        </footer>
      </div>
    </div>
  );
}