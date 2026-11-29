import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import ResponsibleGamingNote from "../components/ResponsibleGamingNote.jsx";
import { MEGA_SOURCE, OPEN_NY_TERMS, POWERBALL_SOURCE } from "../data/resultsSources.js";
import { FLORIDA_HISTORY, floridaOnlyGames } from "../data/lotteryWatch.js";
import drawResults from "../data/drawResults.json";
import { formatDrawDate, formatTimestamp } from "../utils/drawFormat.js";

function latestLine(snapshot, label, href) {
  const draw = snapshot?.draws?.[0];
  if (!draw) {
    return (
      <li>
        <Link to={href}>{label}</Link> does not have a saved draw in this build yet.
      </li>
    );
  }
  return (
    <li>
      <Link to={href}>{label}</Link>: latest saved draw is{" "}
      <time dateTime={draw.drawDate}>{formatDrawDate(draw.drawDate)}</time>
      {snapshot.fetchedAt ? `, file updated ${formatTimestamp(snapshot.fetchedAt)}` : ""}.
    </li>
  );
}

function ResultsHubPage() {
  return (
    <>
      <PageHero
        title="Winning numbers"
        subtitle="Powerball and Mega Millions, copied from New York Open Data. Florida-only games stay on the official history page."
        label="Results"
      />

      <main className="container py-5">
        <section className="content-panel">
          <div className="notice-panel">
            <p className="mb-0">
              LuckyVibe Daily is not affiliated with any lottery. These pages do not sell tickets, and
              they are not a ticket checker. If a number we show disagrees with the certified drawing
              files, the official drawing records control.
            </p>
          </div>

          <h2>What we publish</h2>
          <p>
            Two games get a full page, because their winning numbers are in public datasets that allow
            reuse. Both files are published by the New York State Gaming Commission on NY Open Data,
            under the <a href={OPEN_NY_TERMS} target="_blank" rel="noopener noreferrer">OPEN-NY terms of use</a>.
            We download a recent window at build time, save it in the site, and prerender the pages from
            that file. We do not make a separate URL for every date.
          </p>
          <ul>
            {latestLine(drawResults.powerball, "Powerball winning numbers", "/results/powerball")}
            {latestLine(drawResults.megaMillions, "Mega Millions winning numbers", "/results/mega-millions")}
          </ul>
          <p>
            Powerball source:{" "}
            <a href={POWERBALL_SOURCE.page} target="_blank" rel="noopener noreferrer">{POWERBALL_SOURCE.name}</a>.
            Mega Millions source:{" "}
            <a href={MEGA_SOURCE.page} target="_blank" rel="noopener noreferrer">{MEGA_SOURCE.name}</a>.
            Each game page repeats the dataset link, the JSON endpoint, the last-updated time, and the
            rule that official drawing records control.
          </p>

          <h2>What we do not republish</h2>
          <p>
            Florida-only games are listed here so you can find them, and then the trail leaves this
            site. We do not copy their numbers. Use the{" "}
            <a href={FLORIDA_HISTORY} target="_blank" rel="noopener noreferrer">official Florida Lottery winning-numbers history</a>{" "}
            for {floridaOnlyGames.join(", ")}. One history page covers that whole list.
          </p>
          <p>
            Cash4Life is not a current Florida draw game. It ended in February 2026, so it is not in
            the list above and it does not have a results page here.
          </p>
          <p>
            Draw times and the official video live on <Link to="/watch">how to watch official drawings</Link>.
            A number from the <Link to="/tools/lottery-number-generator">lottery number generator</Link> is
            random entertainment. It is not chosen from this history, and it is not more likely to win
            than a line you pick yourself.
          </p>

          <ResponsibleGamingNote />
        </section>
      </main>
    </>
  );
}

export default ResultsHubPage;
