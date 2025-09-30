import React, { useState, useRef, useEffect } from "react";
import GuessInput from "./GuessInput";
import GameStatus from "./GameStatus";
import "./App.css";
import "./firework.js"; // Import the firework.js

function App() {
  const generateRandomNumber = () => Math.floor(Math.random() * 100) + 1;

  const [targetNumber, setTargetNumber] = useState(generateRandomNumber());
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [history, setHistory] = useState([]);

  const canvasRef = useRef(null);
  const fireworkRef = useRef(null);

  useEffect(() => {
    const resize = () => {
      if (canvasRef.current) {
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = Math.floor(window.innerWidth * dpr);
        canvasRef.current.height = Math.floor(window.innerHeight * dpr);
        canvasRef.current.style.width = `${window.innerWidth}px`;
        canvasRef.current.style.height = `${window.innerHeight}px`;
        const ctx = canvasRef.current.getContext('2d');
        if (ctx && dpr !== 1) ctx.scale(dpr, dpr);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const handleGuess = (newGuess) => {
    if (gameOver) return;

    const guessNum = parseInt(newGuess, 10);
    if (Number.isNaN(guessNum)) {
      setFeedback("Please enter a valid number.");
      return;
    }

    setGuess(newGuess);

    // Use functional updater to ensure consistent state updates
    setAttempts((prev) => {
      const newAttempts = prev + 1;

      if (guessNum === targetNumber) {
        setFeedback(`Correct, ${playerName}! You guessed the number!`);
        setGameOver(true);
        recordHistory(newAttempts);

        // Speak out the congratulatory message if available
        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance("Congratulations! You guessed right!");
          window.speechSynthesis.speak(utterance);
        }

        // Start fireworks
        startFireworks();
      } else if (guessNum > targetNumber) {
        setFeedback("Too high! Try again.");
      } else {
        setFeedback("Too low! Try again.");
      }

      return newAttempts;
    });
  };

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (playerName.trim()) {
      setIsPlaying(true);
    }
  };

  const resetGame = () => {
    setGuess("");
    setFeedback("");
    setAttempts(0);
    setGameOver(false);
    setIsPlaying(false);
    setPlayerName("");
    setTargetNumber(generateRandomNumber());
    stopFireworks();
  };

  const recordHistory = (attemptCount) => {
    const playTime = new Date().toLocaleString();
    const newRecord = {
      name: playerName.trim(),
      attempts: attemptCount,
      time: playTime
    };
    setHistory((prev) => [...prev, newRecord]);
  };

  const deleteRecord = (index) => {
    const updatedHistory = history.filter((_, i) => i !== index);
    setHistory(updatedHistory);
  };

  const deleteAllRecords = () => {
    setHistory([]);
  };

  // Fireworks functions
  const startFireworks = () => {
    if (canvasRef.current) {
      fireworkRef.current = new window.Firework(canvasRef.current);
      fireworkRef.current.start();
    }
  };

  const stopFireworks = () => {
    if (fireworkRef.current) {
      fireworkRef.current.stop();
      fireworkRef.current = null;
    }
  };

  return (
    <div className="App">
      <div className="card-wrapper">
        <div className="card">
          <h1 className="title">Guess the Number</h1>
          <p className="subtitle">Enter a number between 1 and 100 — can you beat the odds?</p>
          {!isPlaying ? (
            <form onSubmit={handleNameSubmit}>
              <input
                type="text"
                placeholder="Enter your name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                aria-label="Player name"
                required
              />
              <button type="submit" className="primary">Start Game</button>
            </form>
          ) : (
            <>
              <h2 style={{ marginTop: 8 }}>Player: {playerName}</h2>
              <GameStatus feedback={feedback} attempts={attempts} />
              <GuessInput
                guess={guess}
                onGuess={handleGuess}
                disabled={gameOver}
                buttonClass="primary"
              />
              {gameOver && <button style={{ marginTop: 12 }} onClick={resetGame} className="ghost">Play Again</button>}
            </>
          )}

          {/* Display Game History */}
          {history.length > 0 && (
            <div className="history">
              <h3>Game History</h3>
              <button onClick={deleteAllRecords} className="ghost" style={{ float: 'right' }}>
                Clear All
              </button>
              <ul>
                {history.map((record, index) => (
                  <li key={index}>
                    <div>
                      <strong>{record.name}</strong> at {record.time}
                    </div>
                    <div>
                      Attempts: {record.attempts} <button onClick={() => deleteRecord(index)} className="ghost">Delete</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </div>
      
      {/* Display Game History */}
      {history.length > 0 && (
        <div className="history">
          <h2>Game History</h2>
          <button onClick={deleteAllRecords} className="delete-button">
            Clear All History
          </button>
          <ul>
            {history.map((record, index) => (
              <li key={index}>
                {record.name} played at {record.time} - Attempts: {record.attempts}{" "}
                <button onClick={() => deleteRecord(index)} className="delete-button">
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Fireworks canvas */}
      <canvas
        ref={canvasRef}
      ></canvas>
    </div>
  );
}

export default App;
