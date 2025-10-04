const apiKey = "e764bf73beae405384171351253009";
const baseUrl = "https://api.weatherapi.com/v1/forecast.json?key=" + apiKey;

async function getWeather() {
  let cityName = document.getElementById("cityInput").value;
  if(!cityName) return alert("Please enter a city name");

  try {
    const response = await fetch(`${baseUrl}&q=${cityName}&days=5&aqi=yes&alerts=no`);
    const data = await response.json();

    document.getElementById("cityName").textContent = data.location.name + ", " + data.location.country;
    document.getElementById("condition").textContent = data.current.condition.text;
    document.getElementById("temperature").textContent = data.current.temp_c + " °C";
    document.getElementById("humidity").textContent = data.current.humidity + " %";
    document.getElementById("wind").textContent = data.current.wind_kph + " kph";
    document.getElementById("feelslike").textContent = data.current.feelslike_c + " °C";
    document.getElementById("aqi").textContent = data.current.air_quality["pm2_5"].toFixed(1);
    document.getElementById("weatherIcon").src = "https:" + data.current.condition.icon;

    const forecastContainer = document.getElementById("forecastCards");
    forecastContainer.innerHTML = "";
    data.forecast.forecastday.forEach(day => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <p><strong>${day.date}</strong></p>
        <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}" />
        <p>${day.day.condition.text}</p>
        <p>Max: ${day.day.maxtemp_c}°C</p>
        <p>Min: ${day.day.mintemp_c}°C</p>
      `;
      forecastContainer.appendChild(card);
    });

  } catch(err) {
    alert("City not found or API error!");
  }
}

document.getElementById("searchBtn").addEventListener("click", getWeather);
document.getElementById("cityInput").addEventListener("keypress", function(e){
  if(e.key === "Enter") getWeather();
});
