import GameResults from "../components/GameResults.jsx";
import drawResults from "../data/drawResults.json";
import { MEGA_SOURCE } from "../data/resultsSources.js";

function MegaMillionsResultsPage() {
  return (
    <GameResults
      title="Mega Millions winning numbers"
      subtitle="The latest draw and the recent history saved from NY Open Data. For reading, not for buying."
      gameName="Mega Millions"
      bonusLabel="Mega Ball"
      multiplierLabel="Megaplier"
      extraLabel=""
      bonusIsSeparate
      source={MEGA_SOURCE}
      snapshot={drawResults.megaMillions}
    >
      <h2>How to read a Mega Millions row</h2>
      <p>
        A current Mega Millions drawing is five white balls from 1 to 70 and one Mega Ball from 1 to
        24. In the NY Open Data file the five white balls are one field and the Mega Ball is its own
        field. We keep that split. We do not fold the Mega Ball into the white balls.
      </p>
      <p>
        Megaplier is the optional multiplier. The dataset has a multiplier column, but many recent
        rows leave it blank. A blank here means the saved file had no Megaplier for that date. We do
        not look up a different site and fill it in, and we do not treat a blank as zero. If a later
        download includes the number, the column shows it.
      </p>
      <p>
        The game matrix changed in 2025. Rows in this recent window are printed as the file recorded
        them. For a prize, a ticket check, or a draw from before this window, use the Mega Millions
        site. This page does not estimate jackpots.
      </p>
    </GameResults>
  );
}

export default MegaMillionsResultsPage;
