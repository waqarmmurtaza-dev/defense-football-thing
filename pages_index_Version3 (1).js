import NamazTimes from '../components/NamazTimes';
import WeatherWidget from '../components/WeatherWidget';

export default function Home() {
  return (
    <>
      <header>
        Defense Football Community
      </header>
      <nav>
        <a href="/">Home</a>
        <a href="/schedule">Schedule</a>
        <a href="/availability">Availability</a>
        <a href="/chat">Chat</a>
      </nav>
      <div className="container">
        <h2>Welcome!</h2>
        <p>This is your central hub for organizing football games, keeping track of timings, weather, and prayer (Namaz).</p>
        <NamazTimes />
        <WeatherWidget />
        <h3>Next Game</h3>
        <p>Friday, 5:30 PM (Adjustable for Namaz & weather)</p>
      </div>
    </>
  );
}