import GameResults from "../components/GameResults.jsx";
import drawResults from "../data/drawResults.json";
import { MEGA_SOURCE } from "../data/resultsSources.js";

function MegaMillionsResultsPage() {
  return (
    <GameResults
      title="Mega Millions winning numbers"
      subtitle="The latest draw and recent winning numbers. For reading, not for buying."
      gameName="Mega Millions"
      bonusLabel="Mega Ball"
      multiplierLabel="Megaplier"
      extraLabel=""
      bonusIsSeparate
      source={MEGA_SOURCE}
      snapshot={drawResults.megaMillions}
    >
      <h2>How a Mega Millions draw is shown</h2>
      <p>
        A current drawing is five white balls from 1 to 70 and one Mega Ball from 1 to 24. The Mega
        Ball is the separate ball, shown in purple.
      </p>
      <p>
        Megaplier is an optional multiplier. Many recent draws don't include it here. A blank means we
        don't have that number, not that it was zero.
      </p>
      <p>
        The game changed in 2025. For a prize, a ticket check, or an older draw, use the Mega Millions
        site. This page doesn't estimate jackpots.
      </p>
    </GameResults>
  );
}

export default MegaMillionsResultsPage;
