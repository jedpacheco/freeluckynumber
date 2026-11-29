import { safeHttpUrl, safeLogo, spotlightRel } from "../data/communitySpotlights.js";

function SpotlightCards({ items = [] }) {
  if (!items.length) {
    return (
      <p className="spotlight-empty">
        Nothing listed yet. If you've already written in, thank you. Yours could be the first card here.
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
          </article>
        );
      })}
    </div>
  );
}

export default SpotlightCards;
