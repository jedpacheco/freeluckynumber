import { ADMIT_IT_DIGITS, ADMIT_IT_TEL, ADMIT_IT_VANITY, PLAY_RESPONSIBLY } from "../data/lotteryWatch.js";

function ResponsibleGamingNote() {
  return (
    <section className="notice-panel" aria-label="Responsible gaming">
      <h2 className="h4">18+ and responsible gaming</h2>
      <p className="mb-0">
        You need to be 18 or older to play Florida Lottery games. We don't sell tickets. If playing
        stops being fun, the Florida Lottery's{" "}
        <a href={PLAY_RESPONSIBLY} target="_blank" rel="noopener noreferrer">Play Responsibly</a> page
        lists free, confidential help, including {ADMIT_IT_VANITY} (<a href={ADMIT_IT_TEL}>{ADMIT_IT_DIGITS}</a>).
      </p>
    </section>
  );
}

export default ResponsibleGamingNote;
