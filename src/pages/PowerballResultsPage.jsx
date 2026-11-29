import GameResults from "../components/GameResults.jsx";
import drawResults from "../data/drawResults.json";
import { POWERBALL_SOURCE } from "../data/resultsSources.js";

function PowerballResultsPage() {
  return (
    <GameResults
      title="Powerball winning numbers"
      subtitle="The latest draw and the recent history saved from NY Open Data. For reading, not for buying."
      gameName="Powerball"
      bonusLabel="Powerball"
      multiplierLabel="Power Play"
      extraLabel="Double Play"
      source={POWERBALL_SOURCE}
      snapshot={drawResults.powerball}
    >
      <h2>How to read a Powerball row</h2>
      <p>
        A current Powerball drawing is five white balls from 1 to 69 and one Powerball from 1 to 26.
        The NY Open Data file prints all six in one field, white balls first and the Powerball last.
        We split them that way. Power Play, when the row includes it, is the multiplier for that
        drawing. It is not a seventh ball.
      </p>
      <p>
        Some nights also have Double Play, a second set of numbers drawn alongside the main game.
        When the dataset includes that field, it is shown on its own line and in its own column. When
        the field is empty, the cell stays empty. An empty cell is not a claim that Double Play was
        skipped. It only means this copy of the file did not include it.
      </p>
      <p>
        The white-ball matrix has changed in earlier years. This page does not rebuild those old
        rules. It prints the numbers the dataset recorded. The game operator's site is the place to
        confirm what a historical row paid.
      </p>
    </GameResults>
  );
}

export default PowerballResultsPage;
