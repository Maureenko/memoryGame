import React from "react";

function ScoreBoard({ score, bestScore}) {
    return (
        <div className="scoreboard">
            <div className="score-item">
                <h3>Score</h3>
                <p className="score-number">{score}</p>
            </div>
            <div className="score-item">
                <h3>Best Score</h3>
                <p className="score-number">{bestScore}</p>
            </div>
        </div>
    );
}

export default ScoreBoard;