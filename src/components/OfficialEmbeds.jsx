import { formatDrawDate } from "../utils/drawFormat.js";

const YT_ID = /^[A-Za-z0-9_-]{6,}$/;

function captionFor(video) {
  const title = String(video.title || "Official drawing").trim();
  const dated = title.match(/^(.*?)(?:\s+)(\d{1,2})-(\d{1,2})-(\d{4})\s*$/);
  if (!dated) return title;
  const [, name, month, day, year] = dated;
  const iso = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  return `${name.trim()}, ${formatDrawDate(iso)}`;
}

function OfficialEmbeds({ videos = [] }) {
  const safe = videos.filter((video) => video && YT_ID.test(video.id)).slice(0, 3);
  if (safe.length === 0) return null;

  return (
    <div className="embed-list">
      {safe.map((video) => (
        <figure key={video.id} className="official-embed">
          <div className="embed-frame">
            <iframe
              src={`https://www.youtube.com/embed/${video.id}`}
              title={captionFor(video)}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <figcaption>{captionFor(video)}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default OfficialEmbeds;
