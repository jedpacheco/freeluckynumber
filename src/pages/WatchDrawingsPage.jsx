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
        subtitle="When the drawings happen, where the official video lives, and what this site does not do."
        label="Watch"
      />

      <main className="container py-5">
        <section className="content-panel">
          <div className="notice-panel">
            <p className="mb-0">
              LuckyVibe Daily is not affiliated with, endorsed by, or operated by the Florida Lottery,
              Powerball, Mega Millions, or any other lottery. When this page says "official Florida Lottery
              drawings," it means the drawings those operators publish themselves. We link to them. We do
              not speak for them, and we do not use their logos.
            </p>
          </div>

          <h2>Why this page exists</h2>
          <p>
            People write to ask where the drawing is on television, or whether a number they saw online
            is the one that was actually drawn. LuckyVibe Daily does not broadcast drawings, does not
            record them, and does not keep a copy of the video. The useful thing we can do is write down
            the schedule in plain language and point at the pages the operators already run.
          </p>
          <p>
            A drawing on this list is a public event with a published clock time. It is not a prediction,
            and watching it does not change the odds of a ticket you already bought. If you only wanted a
            random line for fun, the <Link to="/tools/lottery-number-generator">lottery number generator</Link>{" "}
            is a toy and it says so. If you want the drawing itself, use the links below.
          </p>

          <h2>The evening schedule</h2>
          <p>
            Times below are Eastern Time. They were read from the Florida Lottery's{" "}
            <a href={FLORIDA_DRAW_FAQ} target="_blank" rel="noopener noreferrer">draw games FAQ</a> and
            from the operators' watch pages. Lotteries change clocks. If a line here disagrees with the
            official page, the official page wins. Sales cut-off times are earlier than the drawing and
            vary by retailer, so this list is about when the drawing happens, not when a shop stops
            selling.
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
            Cash4Life is not on that list. It ended as a Florida draw game in February 2026, so it is
            not a current drawing to watch.
          </p>

          <h2>How to watch</h2>
          <p>
            Start with the operator that runs the game. For games sold only in Florida, that is the
            official Florida Lottery. Their{" "}
            <a href={FLORIDA_DRAW_GAMES} target="_blank" rel="noopener noreferrer">draw games page</a>{" "}
            is the front door for Florida Lotto, Fantasy 5, the Pick games, Jackpot Triple Play, and
            Cash Pop, and it also points at the multi-state games they sell. Their{" "}
            <a href={FLORIDA_YOUTUBE} target="_blank" rel="noopener noreferrer">YouTube channel</a> posts
            the drawings after they happen. Those uploads are theirs. We do not mirror the files.
          </p>
          <p>
            Powerball has its own watch page. The live drawing is Monday, Wednesday, and Saturday at
            10:59 p.m. ET on{" "}
            <a href={POWERBALL_WATCH} target="_blank" rel="noopener noreferrer">powerball.com/watch-drawing</a>.
            Open that page on a drawing night if you want the live window. A replay, when they post one,
            lives there too. We do not restream it.
          </p>
          <p>
            Mega Millions draws Tuesday and Friday at 11:00 p.m. ET. The watch page is{" "}
            <a href={MEGA_WATCH} target="_blank" rel="noopener noreferrer">Watch Latest Drawing</a> on
            the Mega Millions site. That is the operator's player, not a LuckyVibe player. The Florida
            Lottery YouTube channel also posts a Mega Millions drawing video after the fact, because
            Florida sells the game. Either official page is a fine place to watch. A social-media repost
            is not a substitute for those two.
          </p>
          <p>
            A practical order, if you are sitting down after dinner: check the day of the week against
            the schedule, open the matching watch page a few minutes early, and leave the tab on the
            operator's site. Florida evening draws such as Florida Lotto and the late Fantasy 5 drawing
            are 11:15 p.m. ET, so they come after Powerball on a Wednesday or Saturday. Pick evening
            drawings are earlier, at 9:45 p.m. ET. Cash Pop is the outlier: five short drawings across
            the day, from 8:45 a.m. through 11:45 p.m. ET, rather than one night-time show.
          </p>
          <p>
            "Live" on those pages means the operator is showing the drawing as it happens. LuckyVibe
            Daily does not insert its own stream in front of that. If a watch page is dark, the drawing
            may simply be over, or it may not be a drawing night. The YouTube channel is the place for
            the recording. Numbers can take a while to show up in the NY Open Data files we use on the{" "}
            <Link to="/results">results pages</Link>. The broadcast and the certified drawing files are
            the record. Our table is a later copy of two multi-state games only.
          </p>

          <h2>A few recent official drawings</h2>
          <p>
            The clips below, when this build has them, are a few recent uploads from the official Florida
            Lottery YouTube channel. The player is YouTube's standard embed, and it is lazy-loaded, so
            the video waits until you are near it. Three clips is the cap. This is not a wall of every
            Cash Pop drawing, and it is not an ad break. For the full list, use the{" "}
            <a href={FLORIDA_YOUTUBE} target="_blank" rel="noopener noreferrer">channel</a>.
          </p>
          <OfficialEmbeds videos={videos} />
          {videos.length === 0 && (
            <p>
              This build does not have an embedded clip. That happens when the channel feed could not
              be read. The watch links above still work, and the next refresh will try the feed again
              without throwing away the page.
            </p>
          )}

          <h2>After you watch</h2>
          <p>
            Powerball and Mega Millions numbers we have copied from NY Open Data are on the{" "}
            <Link to="/results/powerball">Powerball results</Link> and{" "}
            <Link to="/results/mega-millions">Mega Millions results</Link> pages, with the date we saved
            them and a link back to the dataset. Florida-only games are not copied. Look those up on the{" "}
            <a href={FLORIDA_HISTORY} target="_blank" rel="noopener noreferrer">official winning-numbers history</a>.
            Nothing on this site sells a ticket or tells you that a number is due.
          </p>

          <ResponsibleGamingNote />
        </section>
      </main>
    </>
  );
}

export default WatchDrawingsPage;
