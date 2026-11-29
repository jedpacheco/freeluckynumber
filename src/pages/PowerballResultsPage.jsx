import GameResults from "../components/GameResults.jsx";
import drawResults from "../data/drawResults.json";
import { POWERBALL_SOURCE } from "../data/resultsSources.js";

function PowerballResultsPage() {
  return (
    <GameResults
      title="Powerball winning numbers"
      subtitle="The latest draw and recent winning numbers. For reading, not for buying."
      gameName="Powerball"
      bonusLabel="Powerball"
      multiplierLabel="Power Play"
      extraLabel="Double Play"
      source={POWERBALL_SOURCE}
      snapshot={drawResults.powerball}
    >
      <h2>How a Powerball draw is shown</h2>
      <p>
        A current drawing is five white balls from 1 to 69 and one Powerball from 1 to 26. Power Play,
        when it's shown, is the multiplier for that night. It isn't another ball.
      </p>
      <p>
        Some nights also have Double Play, a second set drawn alongside the main game. If it isn't
        listed, it wasn't included with the numbers we have. That doesn't mean the drawing was skipped.
      </p>
      <p>
        The rules have changed over the years. These are the numbers that were drawn. For what an older
        draw paid, check Powerball's own site.
      </p>
    </GameResults>
  );
}

export default PowerballResultsPage;
