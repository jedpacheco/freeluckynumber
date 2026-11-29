import { safeHttpUrl, safeLogo, spotlightRel } from "../data/communitySpotlights.js";

function SpotlightCards({ items = [] }) {
  if (!items.length) {
    return (
      <p className="spotlight-empty">
        The shelf is empty right now, and that is on purpose. A listing appears only after the owner
        reads a submission and adds it by hand. If you already wrote in, it is waiting for that read.
        Yours could be the first card here.
      </p>
    );
  }

  return (
    <div className="spotlight-list">
      {items.map((item) => {
        const href = safeHttpUrl(item.url);
        const logo = safeLogo(item.logo);
        return (
          <article key={`${item.name}-${item.url}`} className={item.sponsored ? "spotlight-card sponsored" : "spotlight-card"}>
            <p className="spotlight-kicker">
              Community
              {item.sponsored && <span className="sponsored-flag">Sponsored</span>}
            </p>
            {logo && <img className="spotlight-logo" src={logo} alt="" />}
            <h3 className="h4">
              {href ? (
                <a href={href} target="_blank" rel={spotlightRel(item)}>{item.name}</a>
              ) : (
                item.name
              )}
            </h3>
            <p className="mb-0">{item.description}</p>
            {item.sponsored && (
              <p className="spotlight-disclosure mb-0">Sponsored listing. The owner marked this card as sponsored.</p>
            )}
          </article>
        );
      })}
    </div>
  );
}

export default SpotlightCards;
