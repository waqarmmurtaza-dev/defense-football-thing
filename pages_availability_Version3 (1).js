export default function Availability() {
  return (
    <>
      <header>Defense Football Community</header>
      <nav>
        <a href="/">Home</a>
        <a href="/schedule">Schedule</a>
        <a href="/availability">Availability</a>
        <a href="/chat">Chat</a>
      </nav>
      <div className="container">
        <h2>Player Availability</h2>
        <p>Let everyone know if you can play the next match:</p>
        {/* Simple list, can be made interactive with a backend or Google Forms */}
        <ul>
          <li>Player 1: ✅</li>
          <li>Player 2: ❌</li>
          <li>Player 3: ✅</li>
          <li>Player 4: ❓</li>
        </ul>
        <p style={{fontSize:'0.95rem'}}>* For interactive availability tracking, connect to Google Sheets or a simple backend.</p>
      </div>
    </>
  );
}