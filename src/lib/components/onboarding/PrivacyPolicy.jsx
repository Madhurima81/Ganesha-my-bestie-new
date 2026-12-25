import React from 'react';
import './PrivacyPolicy.css';
import { PRIVACY_EMAIL } from '../../config/contact';

// Privacy Policy for the LOCAL-ONLY release (2026-12-01): no accounts, no cloud
// sync, no analytics. Child gameplay data stays on the device; only standard
// hosting logs reach Netlify. Must be rewritten before parent accounts / cloud
// sync are ever switched on (see docs/COMPLIANCE.md).
const PrivacyPolicy = ({ onBack }) => {
  return (
    <div className="privacy-policy-screen">
      <div className="privacy-policy-card">
        <div className="privacy-policy-header">
          <button
            type="button"
            className="privacy-policy-back"
            onClick={onBack}
          >
            Back
          </button>
          <h1>Privacy Policy</h1>
          <p>Simple privacy information for parents and guardians.</p>
        </div>

        <div className="privacy-policy-content">
          <section>
            <h2>What GMB saves</h2>
            <p>
              To let your child continue their adventure, GMB saves on this
              device: each child&apos;s nickname and avatar, their game
              progress (scenes finished, stars and symbols found), the answers
              and drawings they make in About Me, and your settings.
            </p>
          </section>

          <section>
            <h2>Where it is kept</h2>
            <p>
              Your child&apos;s gameplay data stays on this device, in the
              browser&apos;s storage. GMB has no child accounts and does not
              upload your child&apos;s profile, progress, answers or drawings.
            </p>
          </section>

          <section>
            <h2>Microphone</h2>
            <p>
              In some Sanskrit practice screens, your child can record
              themselves and listen back. GMB uses the microphone only when
              a recording is started. The recording stays on this device,
              is not uploaded or saved, and is gone when the app is closed.
            </p>
          </section>

          <section>
            <h2>Hosting</h2>
            <p>
              GMB is hosted by Netlify. Like any website, when the app loads,
              Netlify&apos;s servers receive standard technical information such
              as your IP address, browser and device type, and the pages
              requested. This is used to deliver and protect the site. GMB does
              not use it to identify your child.
            </p>
          </section>

          <section>
            <h2>What we do not do</h2>
            <p>
              No ads. No tracking or analytics of your child. No chat with
              other users. We never sell data.
            </p>
          </section>

          <section>
            <h2>How to delete data</h2>
            <p>
              In the Parent Dashboard, you can delete one explorer or tap
              &ldquo;Delete all data&rdquo; to remove every profile, all
              progress and settings from this device. Clearing this site&apos;s
              data in your browser, or removing the app, does the same.
            </p>
          </section>

          <section>
            <h2>Parent contact</h2>
            <p>
              {PRIVACY_EMAIL ? (
                <>Questions about privacy? Email <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.</>
              ) : (
                <>A privacy contact email is coming soon.</>
              )}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
