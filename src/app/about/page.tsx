export const metadata = { title: "About & credits" };

export default function About() {
  return (
    <div className="wrap section narrow prose">
      <div className="eyebrow">About</div>
      <h1 className="page-title">Why a museum of old software?</h1>
      <p>We preserve books, paintings and films, but entire generations of software are quietly disappearing. Programs stop running on modern machines, websites are redesigned beyond recognition or shut down, and the way they looked and felt fades from memory.</p>
      <p>This museum is a place to wander through that history: five halls, from the first home computers to the early social web. Each exhibit tells what the thing was and why it mattered, and links to a place where you can see or use it again: the Internet Archive, the Wayback Machine, or a browser emulator.</p>
      <h2>Visitors</h2>
      <p>Sign in with your email to save exhibits to your own collection, applaud the ones you love, and suggest exhibits that are missing. Suggestions are reviewed before they go on display.</p>
      <h2>Images &amp; credits</h2>
      <p>All screens in this museum are stylised recreations drawn with HTML and CSS for this site. They are not original screenshots, and they are deliberately simplified. Product names, logos and trademarks belong to their respective owners; they are used here only to identify the exhibits.</p>
      <p>Links lead to:</p>
      <ul>
        <li><a href="https://archive.org" target="_blank" rel="noopener noreferrer">Internet Archive</a> software libraries, where many classic programs can be run in the browser.</li>
        <li><a href="https://web.archive.org" target="_blank" rel="noopener noreferrer">Wayback Machine</a>, for archived versions of early websites.</li>
        <li><a href="https://copy.sh/v86/" target="_blank" rel="noopener noreferrer">v86</a> by Fabrice Bellard and contributors, <a href="https://www.pcjs.org" target="_blank" rel="noopener noreferrer">PCjs</a>, <a href="https://infinitemac.org" target="_blank" rel="noopener noreferrer">Infinite Mac</a>, <a href="https://bellard.org/jslinux/" target="_blank" rel="noopener noreferrer">JSLinux</a>, <a href="https://webamp.org" target="_blank" rel="noopener noreferrer">Webamp</a> and <a href="https://98.js.org" target="_blank" rel="noopener noreferrer">98.js</a>, independent projects that emulate classic systems in the browser.</li>
        <li><a href="https://worldwideweb.cern.ch" target="_blank" rel="noopener noreferrer">CERN&apos;s restored first website</a> and the <a href="https://www.spacejam.com/1996/" target="_blank" rel="noopener noreferrer">original Space Jam site</a>.</li>
      </ul>
      <h2>Privacy</h2>
      <p>We store only your email address, the exhibits you save or applaud, and the suggestions you send. We use a single cookie to keep you signed in. We never send marketing email.</p>
    </div>
  );
}

