import { useState } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
import SpotlightCards from "../components/SpotlightCards.jsx";
import {
  communitySpotlights,
  PERMISSION_SENTENCE,
  spotlightMailto
} from "../data/communitySpotlights.js";
import { CONTACT_EMAIL } from "../data/siteContact.js";

function CommunityPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [logo, setLogo] = useState("");
  const [permission, setPermission] = useState(false);
  const [note, setNote] = useState("");
  const templateMailto = spotlightMailto();

  function submitSpotlight(event) {
    event.preventDefault();
    if (!permission) {
      setNote("Please check the box so we know we may show this on the page.");
      return;
    }
    setNote("Your email app should open with the note filled in. Send it to finish.");
    window.location.href = spotlightMailto({ name, description, url, logo });
  }

  return (
    <>
      <PageHero
        title="Community spotlights"
        subtitle="People and projects we're glad to mention."
        label="Community"
      />

      <main className="container py-5">
        <section className="content-panel">
          <h2>About these mentions</h2>
          <p>
            Community spotlights are short notes about people and projects. We add them by hand after
            someone writes in. There's no account and no fee, and the list can stay empty until there's
            a good fit.
          </p>
          <p>
            Most cards are ordinary mentions. If a listing is sponsored, the card says Sponsored.
          </p>

          <h2>Listings</h2>
          <SpotlightCards items={communitySpotlights} />

          <h2>How to be included</h2>
          <p>
            Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, the same address as the{" "}
            <Link to="/contact">contact page</Link>, with the subject "Community spotlight submission".
          </p>
          <p>Include:</p>
          <ul>
            <li>The name you want shown.</li>
            <li>A one-line description.</li>
            <li>The link the card should open.</li>
            <li>A logo, if you want one. A link to an image, or an attachment, is enough. A logo is optional.</li>
            <li>Permission to show the name, description, link, and logo on this page.</li>
          </ul>
          <p>
            Check the box below if you're happy for us to show your name, description, link, and logo
            on this page. We'll still read the note before anything appears. Sending it doesn't mean
            the card will go up.
          </p>

          <h2>What we leave off</h2>
          <p>
            We don't list ticket sellers, or pages whose point is to send someone to buy a lottery
            ticket. We also skip a site we haven't looked at.
          </p>

          <form className="spotlight-form" onSubmit={submitSpotlight}>
            <h2>Send a note</h2>
            <p>
              The button opens an email to {CONTACT_EMAIL} with what you typed. Send it from your mail
              app to finish. If that doesn't work on your phone, use the link under the button.
            </p>
            <label className="form-label fw-bold" htmlFor="spotlight-name">Name</label>
            <input id="spotlight-name" className="form-control tool-input mb-3" value={name} onChange={(event) => setName(event.target.value)} required />

            <label className="form-label fw-bold" htmlFor="spotlight-description">One-line description</label>
            <input id="spotlight-description" className="form-control tool-input mb-3" value={description} onChange={(event) => setDescription(event.target.value)} required />

            <label className="form-label fw-bold" htmlFor="spotlight-url">URL</label>
            <input id="spotlight-url" className="form-control tool-input mb-3" type="url" placeholder="https://" value={url} onChange={(event) => setUrl(event.target.value)} required />

            <label className="form-label fw-bold" htmlFor="spotlight-logo">Logo link, optional</label>
            <input id="spotlight-logo" className="form-control tool-input mb-3" type="url" placeholder="https://" value={logo} onChange={(event) => setLogo(event.target.value)} />

            <label className="spotlight-check" htmlFor="spotlight-permission">
              <input
                id="spotlight-permission"
                type="checkbox"
                checked={permission}
                onChange={(event) => setPermission(event.target.checked)}
                required
              />
              <span>{PERMISSION_SENTENCE}</span>
            </label>

            <button className="btn magic-button mt-3" type="submit">Open this note in my email app</button>
            {note && <p className="mt-3 mb-0" role="status">{note}</p>}
            <p className="mt-3 mb-0">
              <a href={templateMailto}>Open a blank email</a> if you'd rather type it yourself.
            </p>
          </form>
        </section>
      </main>
    </>
  );
}

export default CommunityPage;
