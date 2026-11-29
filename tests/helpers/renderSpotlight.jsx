import React from "react";
import { renderToString } from "react-dom/server";
import SpotlightCards from "../../src/components/SpotlightCards.jsx";

export function renderCards(items) {
  return renderToString(React.createElement(SpotlightCards, { items }));
}
