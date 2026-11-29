import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import OfficialEmbeds from "../components/OfficialEmbeds.jsx";
import ResponsibleGamingNote from "../components/ResponsibleGamingNote.jsx";
import drawResults from "../data/drawResults.json";
import {
  drawSchedule,
  FLORIDA_DRAW_FAQ,
  FLORIDA_DRAW_GAMES,
  FLORIDA_HISTORY,
  FLORIDA_YOUTUBE,
  MEGA_WATCH,
  POWERBALL_WATCH
} from "../data/lotteryWatch.js";

function WatchDrawingsPage() {
  const videos = drawResults?.embeds?.videos || [];

  return (
    <>
      <PageHero
        title="How to watch official drawings"
        subtitle="Drawing times, where to watch, and a few recent replays."
        label="Watch"
      />

      <main className="container py-5">
        <section className="content-panel">
          <div className="notice-panel">
            <p className="mb-0">
              LuckyVibe Daily is not affiliated with the Florida Lottery, Powerball, Mega Millions, or any other lottery.
            </p>
          </div>

          <h2>When the drawings happen</h2>
          <p>
            The lotteries run the drawings. This page is the schedule and the links, so you can find the
            right one without searching around.
          </p>
          <p>
            Times are Eastern. They come from the Florida Lottery{" "}
            <a href={FLORIDA_DRAW_FAQ} target="_blank" rel="noopener noreferrer">draw games FAQ</a> and
            the watch pages below. If a time here and the official page ever disagree, trust the official
            page. Ticket sales stop before the drawing, and that cutoff depends on the shop.
          </p>
          <ul className="schedule-list">
            {drawSchedule.map((item) => (
              <li key={item.game}>
                <strong>{item.game}</strong>
                <span>{item.when}</span>
                <span>{item.time}</span>
              </li>
            ))}
          </ul>
          <p>
            Cash4Life isn't listed. It ended as a Florida draw game in February 2026.
          </p>

          <h2>How to watch</h2>
          <p>
            For Florida Lotto, Fantasy 5, Pick 2, Pick 3, Pick 4, Pick 5, Jackpot Triple Play, and Cash
            Pop, start at the{" "}
            <a href={FLORIDA_DRAW_GAMES} target="_blank" rel="noopener noreferrer">Florida Lottery draw games page</a>.
            The{" "}
            <a href={FLORIDA_YOUTUBE} target="_blank" rel="noopener noreferrer">Florida Lottery YouTube channel</a>{" "}
            posts the drawings afterward.
          </p>
          <p>
            Powerball is live Monday, Wednesday, and Saturday at 10:59 p.m. ET on the{" "}
            <a href={POWERBALL_WATCH} target="_blank" rel="noopener noreferrer">Powerball watch page</a>.
          </p>
          <p>
            Mega Millions is live Tuesday and Friday at 11:00 p.m. ET on the{" "}
            <a href={MEGA_WATCH} target="_blank" rel="noopener noreferrer">Mega Millions watch page</a>.
            The Florida Lottery channel posts that drawing too, since Florida sells the game.
          </p>
          <p>
            A simple way to catch one: check the day, open the matching page a few minutes early, and
            watch it there. On Wednesday and Saturday, Florida Lotto and the evening Fantasy 5 drawing
            follow Powerball, at 11:15 p.m. ET. Evening Pick drawings are earlier, at 9:45 p.m. ET.
            Cash Pop is different: five short drawings through the day, from 8:45 a.m. to 11:45 p.m. ET.
          </p>
          <p>
            If a watch page is quiet, the drawing may be over, or it may not be a drawing night. The
            recording is on the YouTube channel. Powerball and Mega Millions numbers show up a little
            later on the <Link to="/results">results pages</Link>. If those numbers and the official
            drawing disagree, the official record is the one that counts.
          </p>
          <p>
            Watching doesn't change the odds of a ticket you already have. If you only wanted a random
            line for fun, the <Link to="/tools/lottery-number-generator">lottery number generator</Link> is
            a toy, and it says so.
          </p>

          <h2>A few recent official drawings</h2>
          <p>
            Missed a drawing? Here are a few recent ones from the official Florida Lottery YouTube
            channel. Find more on{" "}
            <a href={FLORIDA_YOUTUBE} target="_blank" rel="noopener noreferrer">their channel</a>.
          </p>
          <OfficialEmbeds videos={videos} />
          {videos.length === 0 && (
            <p>
              None are posted here right now. You can still find them on the{" "}
              <a href={FLORIDA_YOUTUBE} target="_blank" rel="noopener noreferrer">Florida Lottery YouTube channel</a>.
            </p>
          )}

          <h2>After you watch</h2>
          <p>
            <Link to="/results/powerball">Powerball</Link> and{" "}
            <Link to="/results/mega-millions">Mega Millions</Link> numbers are on the results pages.
            For Florida-only games, use the{" "}
            <a href={FLORIDA_HISTORY} target="_blank" rel="noopener noreferrer">official winning-numbers history</a>.
            Nothing here sells a ticket or says a number is due.
          </p>

          <ResponsibleGamingNote />
        </section>
      </main>
    </>
  );
}

export default WatchDrawingsPage;
