import { Link } from "react-router-dom";
import PageHero from "./PageHero.jsx";
import DrawBalls from "./DrawBalls.jsx";
import ResponsibleGamingNote from "./ResponsibleGamingNote.jsx";
import { OPEN_NY_TERMS } from "../data/resultsSources.js";
import { FLORIDA_HISTORY, floridaGamesList } from "../data/lotteryWatch.js";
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
              LuckyVibe Daily isn't affiliated with {gameName}, the Florida Lottery, or any other lottery.
              If a number here disagrees with the certified drawing, the official drawing records control.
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
                    {multiplierLabel}: {latest.multiplier ? displayNumber(latest.multiplier) : "not included with this draw"}
                    {". "}
                  </>
                )}
                {bonusIsSeparate
                  ? <>White balls {ballList(latest.numbers)}. {bonusLabel} {latest.bonus ? displayNumber(latest.bonus) : "not included"}.</>
                  : <>The last number is the {bonusLabel}.</>}
              </p>
              {latest.extraRaw && (
                <p className="draw-meta">
                  {extraLabel}: {ballList(latest.extraNumbers)}
                  {latest.extraBonus ? `, ${bonusLabel} ${displayNumber(latest.extraBonus)}` : ""}.
                </p>
              )}
            </div>
          ) : (
            <p>
              Winning numbers aren't posted here yet. Use the official page linked below.
            </p>
          )}

          <h2>Recent history</h2>
          <p>
            {draws.length > 0 ? (
              <>
                Every {gameName} draw
                {oldest ? ` from ${formatDrawDate(oldest.drawDate)} through ${formatDrawDate(latest.drawDate)}` : ""},
                {" "}{draws.length} {draws.length === 1 ? "drawing" : "drawings"}.
              </>
            ) : (
              <>Recent draws will be listed here when they're available.</>
            )}
            {" "}
            {updated ? <>Updated from NY Open Data on {updated}. </> : null}
            Older draws are on the source linked below.
          </p>

          {draws.length > 0 && (
            <>
            <p className="table-hint">On a phone, swipe the table sideways to see every column.</p>
            <div className="table-scroll">
              <table className="draw-table">
                <caption>{gameName} draws, newest first.</caption>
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

          <h2>Source</h2>
          <p>
            These numbers come from the {source.publisher}'s{" "}
            <a href={source.page} target="_blank" rel="noopener noreferrer">{source.name}</a> on {source.portal}.
            The same numbers are in this{" "}
            <a href={source.api} target="_blank" rel="noopener noreferrer">data file</a>.
            Reuse is covered by the{" "}
            <a href={OPEN_NY_TERMS} target="_blank" rel="noopener noreferrer">OPEN-NY terms of use</a>.
          </p>
          <p>
            If these numbers and the certified files kept by the New York Lottery Drawing Unit disagree,
            the official drawing records control. To check a ticket, use{" "}
            <a href={source.operator} target="_blank" rel="noopener noreferrer">{source.operatorLabel}</a>{" "}
            or the lottery that sold it. This page doesn't sell tickets.
          </p>
          <p>
            When {multiplierLabel} isn't shown, it wasn't included with that draw. This page doesn't
            guess a multiplier, a jackpot, or how many people won.
          </p>

          <h2>Florida games</h2>
          <p>
            For {floridaGamesList()}, use the{" "}
            <a href={FLORIDA_HISTORY} target="_blank" rel="noopener noreferrer">official Florida Lottery winning-numbers history</a>.
            Cash4Life ended in Florida in February 2026, so it isn't listed as a current game.
          </p>
          <p>
            Drawing times are on <Link to="/watch">how to watch official drawings</Link>. The{" "}
            <Link to="/tools/lottery-number-generator">lottery number generator</Link> picks at random
            and doesn't use these results.
          </p>

          <ResponsibleGamingNote />
        </section>
      </main>
    </>
  );
}

export default GameResults;
