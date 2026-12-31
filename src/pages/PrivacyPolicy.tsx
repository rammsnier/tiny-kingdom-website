import type { ReactNode } from 'react'
import { site } from '../data/site'

const p = site.privacy

/** Shows the value, or a marked gap when it is not known yet. */
function Fill({ value, gap }: { value: string; gap: string }) {
  return value ? <>{value}</> : <mark>[{gap}]</mark>
}

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  )
}

export function PrivacyPolicy() {
  return (
    <article className="page-top policy">
      <h1>Privacy Policy</h1>
      <p className="policy-meta">
        {site.game}
        <br />
        Valid from: <Fill value={p.effectiveDate} gap="date" />
      </p>
      {!p.reviewed && (
        <p className="policy-draft">
          <strong>Draft.</strong> This policy is being prepared for release. The marked parts are not final and will be completed and checked before
          the game is published.
        </p>
      )}

      <Part id="who" title="Who we are">
        <p>
          {site.game} (“the game”) is made by {site.studio} (“we”), operated by <Fill value={p.legalName} gap="legal name of the company or person" />,{' '}
          <Fill value={p.address} gap="postal address" />. This policy covers the game on Meta Quest and this website.
        </p>
      </Part>

      <Part id="collected" title="Information collected">
        <p>The game is designed to work with the following information. Before release we will confirm this list against the final version.</p>
        <ul>
          <li>
            <strong>Game progress.</strong> Levels, points, upgrades, scores and settings are saved on your headset so that you can continue where you
            stopped.
          </li>
          <li>
            <strong>Room information.</strong> In mixed reality, and only with your permission, the game uses the headset’s room data to find a place
            for the island and keep it there.
          </li>
          <li>
            <strong>Headset and controller movement.</strong> Used while you play, to show the world and your hands in the right place.
          </li>
          <li>
            <strong>Device and usage information.</strong>{' '}
            <mark>[to be confirmed: whether the final version or its components send crash reports, analytics or account identifiers]</mark>
          </li>
        </ul>
        <p>
          <strong>This website</strong> has no accounts, forms, advertising or analytics scripts, and does not set cookies of its own. Our hosting
          provider may process technical data such as your IP address to deliver the site and keep it secure. If you write to us, we receive your
          address and what you tell us.
        </p>
      </Part>

      <Part id="usage" title="How data is used">
        <ul>
          <li>To run the game and save your progress.</li>
          <li>To place the island in your room in mixed reality.</li>
          <li>To answer you when you contact us.</li>
          <li>
            <mark>[other purposes, if the final version has any, and the legal basis for each where the law requires one]</mark>
          </li>
        </ul>
      </Part>

      <Part id="third" title="Third-party services">
        <ul>
          <li>
            <strong>Meta Platforms.</strong> The headset, its system software and the Meta Horizon Store belong to Meta, which may collect data under
            its own privacy policy.
          </li>
          <li>
            <strong>Cloudflare.</strong> Hosts this website.
          </li>
          <li>
            <strong>Game engine and development kits.</strong> The game is made with Unity and Meta’s development kits.{' '}
            <mark>[to be confirmed: which data, if any, they process in the final version]</mark>
          </li>
        </ul>
      </Part>

      <Part id="retention" title="Data retention">
        <p>
          Data saved on your headset stays there until you delete it or uninstall the game. We keep messages you send us for{' '}
          <Fill value={p.retention} gap="period" />.
        </p>
      </Part>

      <Part id="deletion" title="Requesting deletion of your data">
        <p>To delete what is stored on your headset, uninstall the game. You can withdraw the room permission in the headset’s settings at any time.</p>
        <p>
          To ask us to delete, correct or give you a copy of personal data that we hold, write to <PolicyEmail /> with the subject “Data request”. We
          answer within <Fill value={p.responseTime} gap="response time" />. Depending on where you live, you may also complain to your data protection
          authority.
        </p>
      </Part>

      <Part id="children" title="Children">
        <p>
          The game is intended for <Fill value={p.ageGroup} gap="age group declared in the Meta dashboard" />. Meta’s own age rules for its headsets and
          accounts also apply.
        </p>
      </Part>

      <Part id="changes" title="Changes to this policy">
        <p>We will publish changes on this page and update the date at the top.</p>
      </Part>

      <Part id="policy-contact" title="Contact information">
        <p>
          <Fill value={p.legalName} gap="legal name" />
          <br />
          <Fill value={p.address} gap="postal address" />
          <br />
          <PolicyEmail />
        </p>
      </Part>
    </article>
  )
}

function PolicyEmail() {
  return p.email ? <a href={`mailto:${p.email}`}>{p.email}</a> : <mark>[privacy contact email]</mark>
}
