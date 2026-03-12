import React from "react";

export default function App() {
  const [score, setScore] = React.useState(4);
  const getScoreBarStyle = () => {
    
    // 1- Compute width 
    

        const scoreWidth = `${(score / 10) * 100}%`;

        // 2- Compute color (optional)
        let scoreColor = `#f3bc47`;
        if (score >= 8) {
          scoreColor = `#a4d65e`;
        } else if (score >= 5) {
          scoreColor = `#b3d84f`;
        } else if (score >= 3) {
          scoreColor = `#c4d450`;
        }

    // 3 - Return the style object
    return {
      width: scoreWidth,
      backgroundColor: scoreColor,
    };
  };

  return (
    <>
      <div className="score-panel">
        <h1>My Score in React</h1>

        <small>Enter a score (0 to 10): </small>
        <input 
          type="number" 
          min="0" 
          max="10"
          step="1"
          value={score}
          onChange={(e) => {
            const rawValue = e.target.value;
            if (rawValue === "") {
              setScore(0);
              return;
            }

            const nextScore = Math.trunc(Number(rawValue));
            if (Number.isNaN(nextScore)) {
              return;
            }

            setScore(Math.min(10, Math.max(0, nextScore)));
          }}
        ></input>

        <div className="score-bar">
          <div className="score-bar-value" style={getScoreBarStyle()}></div>
        </div>
      </div>
    </>
  );
}
