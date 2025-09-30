const url = ('https://weather-by-api-ninjas.p.rapidapi.com/v1/weather?city=Delhi' , options);
const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': 'YOUR_API_KEY_HERE', // hide in .env for real apps
    'x-rapidapi-host': 'weather-by-api-ninjas.p.rapidapi.com'
  }
};

async function getWeather() {
  try {
    const response = await fetch(url, options);
    const result = await response.json();

    console.log(result);

    // Example: Display some values in HTML
    document.body.innerHTML += `
      <h2>Weather in Seattle</h2>
      <ul>
        <li>Temperature: ${result.temp}°C</li>
        <li>Feels Like: ${result.feels_like}°C</li>
        <li>Humidity: ${result.humidity}%</li>
        <li>Wind Speed: ${result.wind_speed} m/s</li>
        <li>Sunrise: ${new Date(result.sunrise * 1000).toLocaleTimeString()}</li>
        <li>Sunset: ${new Date(result.sunset * 1000).toLocaleTimeString()}</li>
      </ul>
    `;
  } catch (error) {
    console.error('Error fetching weather:', error);
  }
}

getWeather();

