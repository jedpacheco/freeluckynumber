const YT_ID = /^[A-Za-z0-9_-]{6,}$/;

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
              title={video.title || "Official Florida Lottery drawing"}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <figcaption>
            {video.title}. This is an official Florida Lottery YouTube upload, played in YouTube's
            own player. LuckyVibe Daily does not download or rehost the video.
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default OfficialEmbeds;
