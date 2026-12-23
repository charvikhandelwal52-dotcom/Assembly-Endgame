import { getFarewellText } from "./utils";
import { languages } from "./language";

export default function Status(props) {
  function renderGameStatus() {
    if (!props.isGameOver && props.isLastGuessIncorrect) {
      return (
        <p className="status-sec farewell-msg">
          {getFarewellText(languages[props.wrongGuessCount - 1].name)}
        </p>
      );
    }

    if (props.isGameOver && props.isGameWon) {
      return (
        <div className="status-sec" style={{ backgroundColor: "#10a95b" }}>
          <p>You Won!</p>
          <span>Well Done!</span>
        </div>
      );
    }

    if (props.isGameOver && props.isGameLost) {
      return (
        <div className="status-sec" style={{ backgroundColor: "red" }}>
          <p>Game Over!</p>
          <span>Better luck next time</span>
        </div>
      );
    }
  }

  return <div className="status-sec">{renderGameStatus()}</div>;
}
