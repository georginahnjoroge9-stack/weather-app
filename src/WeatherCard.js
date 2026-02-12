export default function WeatherCard({ data }) {
  return (
    <div className="card">
      <h2>{data.location}</h2>
      <p className="temp">{data.temperature}°C</p>
      <p>Wind: {data.windspeed} km/h</p>
      <p>Direction: {data.winddirection}°</p>
      <p>Weather Code: {data.weathercode}</p>
    </div>
  );
}
