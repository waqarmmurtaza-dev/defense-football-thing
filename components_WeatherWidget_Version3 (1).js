// Placeholder for weather widget
export default function WeatherWidget() {
  return (
    <div style={{margin: '1rem 0', padding: '1rem', background: '#e2f8e8', borderRadius: '7px'}}>
      <strong>Weather</strong>
      <div>
        {/* TODO: Fetch and show weather info using a free API (e.g. OpenWeatherMap) */}
        Temp: 28°C, Clear sky
      </div>
    </div>
  );
}