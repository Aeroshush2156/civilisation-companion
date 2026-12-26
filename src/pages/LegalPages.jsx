import { Link } from 'react-router-dom'

function Page({ title, children }) {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 overflow-y-auto p-6 text-sm leading-relaxed">
      <Link to="/" className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Civilisation Companion</Link>
      <h1 className="mt-3 font-display text-3xl font-semibold">{title}</h1>
      <div className="mt-4 flex flex-col gap-3">{children}</div>
    </main>
  )
}

export function PrivacyPage() {
  return (
    <Page title="Privacy">
      <p>Civilisation Companion is a small hobby project that maps the places shown in Kenneth Clark's <em>Civilisation</em>. It is not run as a business.</p>
      <h2 className="font-display text-lg font-semibold">What is stored about you</h2>
      <ul className="list-disc pl-5">
        <li>When you sign in with Google, the app receives your email address, name and profile picture from Google. The email address identifies your account. The app does not ask for your contacts, calendar or anything else in your Google account.</li>
        <li>The places and works you tick as visited, linked to your account.</li>
        <li>Any note you send from the Feedback tab, linked to your account. Only the person who runs the app can read feedback.</li>
      </ul>
      <p>Other signed-in users cannot see your ticks, your feedback or your email address.</p>
      <h2 className="font-display text-lg font-semibold">Who handles it</h2>
      <ul className="list-disc pl-5">
        <li>Supabase stores accounts, ticks and feedback, and serves the clips.</li>
        <li>Vercel hosts the website.</li>
        <li>Google handles the sign-in.</li>
        <li>Protomaps provides the map tiles, so your device contacts it when a map is shown.</li>
      </ul>
      <p>Each of these services may see technical details such as your IP address when your device contacts it. The app has no advertising and no analytics, and nothing is sold or shared for marketing.</p>
      <h2 className="font-display text-lg font-semibold">Your location</h2>
      <p>If you allow it, your phone's location is used on your device to show where you are on the map. It is not sent to or stored by this app.</p>
      <h2 className="font-display text-lg font-semibold">Deleting your data</h2>
      <p>To have your account and its data deleted, send a request from the Feedback tab and it will be removed.</p>
    </Page>
  )
}

export function TermsPage() {
  return (
    <Page title="Terms of use">
      <p>Civilisation Companion is a personal project shared with a small number of friends. By signing in you agree to these simple terms.</p>
      <ul className="list-disc pl-5">
        <li>Use it for your own enjoyment and do not share your access with others. Places are limited and the app may be full.</li>
        <li>The short clips come from the BBC series <em>Civilisation</em> and belong to their rights holders. They are shown here only to help you find the places they film. Do not copy, download or redistribute them.</li>
        <li>Facts, dates and links are gathered from public sources and may contain mistakes. Check opening times, tickets and directions before you travel.</li>
        <li>The app is provided as it is, with no promise that it will always be available or accurate. It may change or be switched off at any time, and your account may be removed.</li>
        <li>Please send problems or corrections through the Feedback tab.</li>
      </ul>
    </Page>
  )
}
