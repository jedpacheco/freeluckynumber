import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import ResponsibleGamingNote from "../components/ResponsibleGamingNote.jsx";
import { MEGA_SOURCE, OPEN_NY_TERMS, POWERBALL_SOURCE } from "../data/resultsSources.js";
import { FLORIDA_HISTORY, floridaGamesList } from "../data/lotteryWatch.js";
import drawResults from "../data/drawResults.json";
import { formatDrawDate, formatTimestamp } from "../utils/drawFormat.js";

function latestLine(snapshot, label, href) {
  const draw = snapshot?.draws?.[0];
  if (!draw) {
    return (
      <li>
        <Link to={href}>{label}</Link> will be listed here when the latest draw is available.
      </li>
    );
  }
  const updated = formatTimestamp(snapshot.fetchedAt);
  return (
    <li>
      <Link to={href}>{label}</Link>: latest draw{" "}
      <time dateTime={draw.drawDate}>{formatDrawDate(draw.drawDate)}</time>
      {updated ? `. Updated ${updated}` : ""}.
    </li>
  );
}

function ResultsHubPage() {
  return (
    <>
      <PageHero
        title="Winning numbers"
        subtitle="Recent Powerball and Mega Millions numbers. Florida games stay on the official history page."
        label="Results"
      />

      <main className="container py-5">
        <section className="content-panel">
          <div className="notice-panel">
            <p className="mb-0">
              LuckyVibe Daily isn't affiliated with any lottery, and these pages don't sell tickets. If a
              number here disagrees with the certified drawing, the official drawing records control.
            </p>
          </div>

          <h2>Recent multi-state draws</h2>
          <p>
            Powerball and Mega Millions each have a page with the latest draw and the last several
            months. The numbers come from public files the New York State Gaming Commission shares on
            NY Open Data, under the{" "}
            <a href={OPEN_NY_TERMS} target="_blank" rel="noopener noreferrer">OPEN-NY terms of use</a>.
          </p>
          <ul>
            {latestLine(drawResults.powerball, "Powerball winning numbers", "/results/powerball")}
            {latestLine(drawResults.megaMillions, "Mega Millions winning numbers", "/results/mega-millions")}
          </ul>
          <p>
            Sources: the{" "}
            <a href={POWERBALL_SOURCE.page} target="_blank" rel="noopener noreferrer">{POWERBALL_SOURCE.name}</a>{" "}
            and the{" "}
            <a href={MEGA_SOURCE.page} target="_blank" rel="noopener noreferrer">{MEGA_SOURCE.name}</a>.
          </p>

          <h2>Florida games</h2>
          <p>
            {floridaGamesList()} are on the{" "}
            <a href={FLORIDA_HISTORY} target="_blank" rel="noopener noreferrer">official Florida Lottery winning-numbers history</a>.
            Cash4Life ended in Florida in February 2026, so it isn't listed as a current game.
          </p>
          <p>
            Drawing times and video are on <Link to="/watch">how to watch official drawings</Link>. The{" "}
            <Link to="/tools/lottery-number-generator">lottery number generator</Link> is just for fun. A
            random line isn't more likely to win than one you pick yourself.
          </p>

          <ResponsibleGamingNote />
        </section>
      </main>
    </>
  );
}

export default ResultsHubPage;
