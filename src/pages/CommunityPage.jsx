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
      setNote("Check the permission box before opening the email. We need that grant in writing.");
      return;
    }
    setNote("Opening your email app with the fields filled in. Send the message to finish the submission.");
    window.location.href = spotlightMailto({ name, description, url, logo });
  }

  return (
    <>
      <PageHero
        title="Community spotlights"
        subtitle="A short shelf of people and projects the owner has agreed to mention. Nothing here is an ad unit."
        label="Community"
      />

      <main className="container py-5">
        <section className="content-panel">
          <h2>What this shelf is</h2>
          <p>
            Community spotlights are a curated list. A card goes up only after a person reads the
            submission and adds it by hand to a data file in this site. There is no account, no
            automatic posting, and no payment button. The shelf can stay empty for a long time. Empty
            is better than a list nobody checked.
          </p>
          <p>
            A spotlight is not an advertisement block. This page does not place the cards next to a
            Google AdSense unit, and the cards are not styled like one. Ordinary outbound links use
            rel="nofollow noopener". If the owner marks a listing sponsored, that link switches to
            rel="sponsored" and the card says Sponsored, so a reader can tell the difference.
          </p>

          <h2>Listings</h2>
          <SpotlightCards items={communitySpotlights} />

          <h2>How to submit</h2>
          <p>
            The site has no backend to store a form, so a submission is an email. That is the same
            route as the <Link to="/contact">contact page</Link>, on purpose. Write to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the subject "Community spotlight
            submission".
          </p>
          <p>Put these in the message:</p>
          <ul>
            <li>The name you want shown.</li>
            <li>A one-line description.</li>
            <li>The URL the card should open.</li>
            <li>A logo, if you want one. A link to an image, or an attachment, is enough. A logo is optional.</li>
            <li>
              The permission line, which the checkbox below records: {PERMISSION_SENTENCE}
            </li>
          </ul>
          <p>
            The checkbox is the grant of display rights. Without it, we do not have permission to put
            the name, description, URL, or logo on this page, so the submission stops there. Sending
            the email does not mean the card will appear. The owner still has to approve it.
          </p>

          <h2>What we will not list</h2>
          <p>
            We will not list ticket sellers, gambling affiliates, or a page whose point is to send
            someone to buy a lottery ticket. We also will not list a site we have not opened. If a
            submission is a fit, it gets added in a later edit of the data file. Until that edit, the
            placeholder above stays.
          </p>

          <form className="spotlight-form" onSubmit={submitSpotlight}>
            <h2>Email a submission</h2>
            <p>
              This form does not upload anything to LuckyVibe Daily. It opens a message in your email
              app, addressed to {CONTACT_EMAIL}, with the fields and the permission sentence in the body.
              You still press send. If email apps and forms do not get along on your device, use the
              template link under the button. It carries the same permission sentence.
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

            <button className="btn magic-button mt-3" type="submit">Open this submission in my email app</button>
            {note && <p className="mt-3 mb-0" role="status">{note}</p>}
            <p className="mt-3 mb-0">
              <a href={templateMailto}>Open a blank submission email</a> if you would rather type the
              fields yourself. The message still includes the permission sentence.
            </p>
          </form>
        </section>
      </main>
    </>
  );
}

export default CommunityPage;
