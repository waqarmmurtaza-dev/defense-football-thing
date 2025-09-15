import NamazTimes from '../components/NamazTimes';
import WeatherWidget from '../components/WeatherWidget';

export default function Schedule() {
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
        <h2>Schedule</h2>
        <NamazTimes />
        <WeatherWidget />
        <table width="100%" border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Time</th>
              <th>Adjust for Namaz/Weather</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Friday</td>
              <td>5:30 PM</td>
              <td>✔️</td>
            </tr>
            <tr>
              <td>Sunday</td>
              <td>6:00 PM</td>
              <td>✔️</td>
            </tr>
          </tbody>
        </table>
        <p style={{marginTop:'1rem'}}>* Game times automatically consider Namaz and weather conditions.</p>
      </div>
    </>
  );
}