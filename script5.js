const apiKey = "c0f677483e4880be2387fed6fae72407"; // Replace with your OpenWeatherMap API key
const weatherResult = document.getElementById("weatherResult");

// Fetch weather by city name
async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    alert("Please enter a city name");
    return;
  }
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);
  const data = await response.json();
  displayWeather(data);
}

// Fetch weather by geolocation
function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

      const response = await fetch(url);
      const data = await response.json();
      displayWeather(data);
    });
  } else {
    alert("Geolocation not supported by this browser.");
  }
}

// Display weather info
function displayWeather(data) {
  if (data.cod === "404") {
    weatherResult.innerHTML = `<p>❌ City not found!</p>`;
    return;
  }

  weatherResult.innerHTML = `
    <h2>📍 ${data.name}, ${data.sys.country}</h2>
    <p>🌡 Temperature: ${data.main.temp}°C</p>
    <p>☁ Condition: ${data.weather[0].description}</p>
    <p>💧 Humidity: ${data.main.humidity}%</p>
    <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
  `;
}
