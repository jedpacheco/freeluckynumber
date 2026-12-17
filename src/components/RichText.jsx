import { Link } from "react-router-dom";

// Tiny formatter for article/guide text.
// Blocks are separated by blank lines. "## " = heading, "### " = subheading,
// lines starting with "- " = bullet list, "1. " = numbered list,
// a block of "| cell | cell |" lines = table.
// Inline [text](/path) = link, **text** = bold.
function renderInline(text, keyBase) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m;
  let i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[3] != null) {
      parts.push(<strong key={`${keyBase}-${i++}`}>{m[3]}</strong>);
    } else {
      const href = m[2];
      if (href.startsWith("/")) {
        parts.push(<Link key={`${keyBase}-${i++}`} to={href}>{m[1]}</Link>);
      } else {
        parts.push(
          <a key={`${keyBase}-${i++}`} href={href} target="_blank" rel="noopener noreferrer">{m[1]}</a>
        );
      }
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function RichText({ text }) {
  const blocks = text.trim().split(/\n\s*\n/);
  return (
    <>
      {blocks.map((block, idx) => {
        const b = block.trim();
        if (b.startsWith("### ")) return <h3 key={idx} className="h5 mt-4">{renderInline(b.slice(4), idx)}</h3>;
        if (b.startsWith("## ")) return <h2 key={idx} className="h4 mt-4">{renderInline(b.slice(3), idx)}</h2>;
        if (b.startsWith("- ")) {
          const items = b.split("\n").map((l) => l.replace(/^- /, "").trim()).filter(Boolean);
          return (
            <ul key={idx}>
              {items.map((it, j) => <li key={j}>{renderInline(it, `${idx}-${j}`)}</li>)}
            </ul>
          );
        }
        const numbered = b.split("\n").map((l) => l.trim()).filter(Boolean);
        if (numbered.length > 0 && numbered.every((l) => /^\d+\.\s+/.test(l))) {
          return (
            <ol key={idx}>
              {numbered.map((it, j) => <li key={j}>{renderInline(it.replace(/^\d+\.\s+/, ""), `${idx}-${j}`)}</li>)}
            </ol>
          );
        }
        const tableLines = b.split("\n").map((l) => l.trim()).filter(Boolean);
        if (tableLines.length >= 2 && tableLines.every((l) => l.startsWith("|") && l.endsWith("|"))) {
          const cells = (line) => line.replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
          const isRule = (line) => /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line);
          const header = cells(tableLines[0]);
          const rows = tableLines.slice(1).filter((line) => !isRule(line));
          return (
            <table key={idx} className="letter-table">
              <thead>
                <tr>{header.map((cell, j) => <th key={j}>{renderInline(cell, `${idx}-h-${j}`)}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map((line, r) => (
                  <tr key={r}>
                    {cells(line).map((cell, j) => <td key={j}>{renderInline(cell, `${idx}-${r}-${j}`)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }
        return <p key={idx}>{renderInline(b.replace(/\n/g, " "), idx)}</p>;
      })}
    </>
  );
}

export default RichText;
