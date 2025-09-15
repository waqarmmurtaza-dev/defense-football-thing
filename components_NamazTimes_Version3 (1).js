// Placeholder for Namaz timings widget
export default function NamazTimes() {
  return (
    <div style={{margin: '1rem 0', padding: '1rem', background: '#e2ecf8', borderRadius: '7px'}}>
      <strong>Namaz Timings</strong>
      <div>
        {/* TODO: Fetch and display today's Namaz timings using a free API (e.g. Aladhan.com API) */}
        Fajr: 5:00 AM | Dhuhr: 1:15 PM | Asr: 4:30 PM | Maghrib: 6:30 PM | Isha: 8:00 PM
      </div>
    </div>
  );
}