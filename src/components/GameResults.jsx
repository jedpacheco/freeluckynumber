import { Link } from "react-router-dom";
import PageHero from "./PageHero.jsx";
import DrawBalls from "./DrawBalls.jsx";
import ResponsibleGamingNote from "./ResponsibleGamingNote.jsx";
import { OPEN_NY_TERMS } from "../data/resultsSources.js";
import { FLORIDA_HISTORY, floridaOnlyGames } from "../data/lotteryWatch.js";
import { displayNumber, formatDrawDate, formatTimestamp } from "../utils/drawFormat.js";

function ballList(values) {
  if (!values || values.length === 0) return "—";
  return values.map(displayNumber).join(" ");
}

function GameResults({
  title,
  subtitle,
  gameName,
  bonusLabel,
  multiplierLabel,
  extraLabel,
  bonusIsSeparate = false,
  source,
  snapshot,
  children
}) {
  const draws = Array.isArray(snapshot?.draws) ? snapshot.draws : [];
  const latest = draws[0];
  const oldest = draws[draws.length - 1];
  const showMultiplier = draws.some((draw) => draw.multiplier);
  const showExtra = draws.some((draw) => draw.extraRaw);
  const updated = formatTimestamp(snapshot?.fetchedAt);

  return (
    <>
      <PageHero title={title} subtitle={subtitle} label="Results" />
      <main className="container py-5">
        <section className="content-panel">
          <div className="notice-panel">
            <p className="mb-0">
              LuckyVibe Daily is not affiliated with, endorsed by, or operated by {gameName}, the Florida
              Lottery, or any other lottery. These rows are a copy of a public dataset. If a number here
              disagrees with the certified drawing files, the official drawing records control.
            </p>
          </div>

          {children}

          <h2>Latest draw</h2>
          {latest ? (
            <div className="latest-draw">
              <p className="draw-date">
                <time dateTime={latest.drawDate}>{formatDrawDate(latest.drawDate)}</time>
              </p>
              <DrawBalls draw={latest} bonusLabel={bonusLabel} />
              <p className="draw-meta">
                {showMultiplier && (
                  <>
                    {multiplierLabel}: {latest.multiplier ? displayNumber(latest.multiplier) : "not in this dataset row"}
                    {". "}
                  </>
                )}
                {bonusIsSeparate ? (
                  <>
                    Winning-numbers field: {latest.rawNumbers}. {bonusLabel} field: {latest.bonus ? displayNumber(latest.bonus) : "blank"}.
                  </>
                ) : (
                  <>Winning-numbers field: {latest.rawNumbers}. The last number is the {bonusLabel}.</>
                )}
              </p>
              {latest.extraRaw && (
                <p className="draw-meta">
                  {extraLabel}: {ballList(latest.extraNumbers)}
                  {latest.extraBonus ? `, ${bonusLabel} ${displayNumber(latest.extraBonus)}` : ""}.
                  Dataset field: {latest.extraRaw}.
                </p>
              )}
            </div>
          ) : (
            <p>
              No saved draws are in this snapshot. The last fetch did not replace the file, or the file
              has not been filled in yet. Check the operator page linked below, and the build will keep
              the next good copy it can download.
            </p>
          )}

          <h2>Recent history</h2>
          <p>
            {draws.length > 0 ? (
              <>
                This table is every {gameName} draw in the saved window
                {oldest ? `, from ${formatDrawDate(oldest.drawDate)} through ${formatDrawDate(latest.drawDate)}` : ""}.
                {" "}That is {draws.length} {draws.length === 1 ? "drawing" : "drawings"}, not a separate page for each date.
              </>
            ) : (
              <>The history table appears here once a snapshot is saved.</>
            )}
            {" "}
            {updated ? <>Last updated from NY Open Data on {updated}. </> : null}
            Older draws stay on the dataset page. We do not publish a URL per drawing.
          </p>

          {draws.length > 0 && (
            <>
            <p className="table-hint">On a phone, swipe the table sideways to see every column.</p>
            <div className="table-scroll">
              <table className="draw-table">
                <caption>{gameName} draws in this NY Open Data snapshot, newest first.</caption>
                <thead>
                  <tr>
                    <th scope="col">Draw date</th>
                    <th scope="col">Numbers</th>
                    <th scope="col">{bonusLabel}</th>
                    {showMultiplier && <th scope="col">{multiplierLabel}</th>}
                    {showExtra && <th scope="col">{extraLabel}</th>}
                  </tr>
                </thead>
                <tbody>
                  {draws.map((draw) => (
                    <tr key={draw.drawDate}>
                      <th scope="row"><time dateTime={draw.drawDate}>{formatDrawDate(draw.drawDate)}</time></th>
                      <td>{ballList(draw.numbers)}</td>
                      <td>{draw.bonus ? displayNumber(draw.bonus) : "—"}</td>
                      {showMultiplier && <td>{draw.multiplier ? displayNumber(draw.multiplier) : "—"}</td>}
                      {showExtra && (
                        <td>
                          {draw.extraRaw
                            ? `${ballList(draw.extraNumbers)}${draw.extraBonus ? ` + ${displayNumber(draw.extraBonus)}` : ""}`
                            : "—"}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            </>
          )}

          <h2>Where these numbers come from</h2>
          <p>
            The rows are copied from the {source.publisher}'s dataset "{source.name}" on {source.portal}.
            The human-readable file is the{" "}
            <a href={source.page} target="_blank" rel="noopener noreferrer">{source.name} dataset</a>.
            The same rows are available as JSON at the{" "}
            <a href={source.api} target="_blank" rel="noopener noreferrer">public API endpoint</a>.
            Reuse of NY Open Data is allowed under the{" "}
            <a href={OPEN_NY_TERMS} target="_blank" rel="noopener noreferrer">OPEN-NY terms of use</a>.
            No app token is required for this copy, and nothing here is sold.
          </p>
          <p>
            The dataset's own note says the numbers are believed to be accurate, and that a disagreement
            with the certified files kept by the New York Lottery Drawing Unit is settled by those files.
            Official drawing records control. Confirm a prize or a ticket on{" "}
            <a href={source.operator} target="_blank" rel="noopener noreferrer">{source.operatorLabel}</a>{" "}
            or with the lottery that sold the ticket. This page is not a ticket checker and it has no
            button for buying a ticket.
          </p>
          <p>
            A blank multiplier means that field was empty in the dataset row. We leave it blank. We do
            not guess a {multiplierLabel}, a jackpot, or a winner count, because this file does not
            include those.
          </p>

          <h2>Florida-only games are not copied here</h2>
          <p>
            Florida Lotto, Fantasy 5, Pick 2, Pick 3, Pick 4, Pick 5, Jackpot Triple Play, and Cash Pop
            are not republished on LuckyVibe Daily. Their history is on the{" "}
            <a href={FLORIDA_HISTORY} target="_blank" rel="noopener noreferrer">official Florida Lottery winning-numbers history</a>.
            {" "}{floridaOnlyGames.join(", ")} all use that one page. Cash4Life is not a current Florida
            draw game. It ended in February 2026, so it is not in that list.
          </p>
          <p>
            For the broadcast times, see <Link to="/watch">how to watch official drawings</Link>. A random
            line from the <Link to="/tools/lottery-number-generator">lottery number generator</Link> is a
            toy. It is not more likely than any other line, and it does not use this table.
          </p>

          <ResponsibleGamingNote />
        </section>
      </main>
    </>
  );
}

export default GameResults;
