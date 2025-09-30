import React, { useState, useRef, useEffect } from "react";

function GuessInput({ guess, onGuess, disabled, buttonClass }) {
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (!disabled && inputRef.current) inputRef.current.focus();
  }, [disabled]);

  const handleInputChange = (e) => {
    // allow only digits and optional leading whitespace trimmed later
    const v = e.target.value;
    setInputValue(v);
  };

  const handleGuessSubmit = () => {
    if (inputValue === "") return;
    onGuess(inputValue.trim());
    setInputValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleGuessSubmit();
    }
  };

  return (
    <div className="controls" role="group" aria-label="Guess controls">
      <label htmlFor="guess-input" className="visually-hidden">Enter your guess</label>
      <input
        id="guess-input"
        ref={inputRef}
        type="number"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="1 - 100"
        disabled={disabled}
        aria-disabled={disabled}
        aria-label="Enter your numeric guess"
        min={1}
        max={100}
      />
      <button onClick={handleGuessSubmit} disabled={disabled} className={`${buttonClass || "primary"}`}>
        Guess
      </button>
    </div>
  );
}

export default GuessInput;
