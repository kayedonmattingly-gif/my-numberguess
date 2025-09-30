import React from "react";

function GameStatus({ feedback, attempts }) {
  const statusClass = feedback && feedback.toLowerCase().includes('correct') ? 'feedback success' : feedback ? 'feedback' : 'feedback';

  return (
    <div>
      <p aria-live="polite" id="game-feedback" className={statusClass}>{feedback || 'Make a guess between 1 and 100.'}</p>
      <p className="attempts">Attempts: {attempts}</p>
    </div>
  );
}

export default GameStatus;
