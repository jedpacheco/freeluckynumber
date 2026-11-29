import { displayNumber } from "../utils/drawFormat.js";

function Ball({ value, bonus = false, label }) {
  return (
    <span className={bonus ? "number-ball bonus-ball" : "number-ball"} aria-label={`${label} ${displayNumber(value)}`}>
      {displayNumber(value)}
    </span>
  );
}

function DrawBalls({ draw, bonusLabel }) {
  if (!draw) return null;
  return (
    <div className="number-ball-row draw-balls">
      {(draw.numbers || []).map((value, index) => (
        <Ball key={`${draw.drawDate}-n-${index}`} value={value} label="White ball" />
      ))}
      {draw.bonus && <Ball value={draw.bonus} bonus label={bonusLabel} />}
    </div>
  );
}

export default DrawBalls;
