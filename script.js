const apiKey = "882f717ee04600b363397605e2439957";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityEl = document.querySelector(".city");
const tempEl = document.querySelector(".temp");
const humidityEl = document.querySelector(".humidity");
const windEl = document.querySelector(".wind");
const searchBoxEl = document.querySelector(".search input");
const searchBtnEl = document.querySelector(".search button");
const weatherIconEl = document.querySelector(".weather-icon");
const weatherEl = document.querySelector(".weather");
const errorEl = document.querySelector(".error");

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if (response.status === 404) {
    errorEl.style.display = "block";
    weatherEl.style.display = "none";
  } else {
    let data = await response.json();

    cityEl.textContent = data.name;
    tempEl.textContent = Math.round(data.main.temp) + "°c";
    humidityEl.textContent = data.main.humidity + "%";
    windEl.textContent = data.wind.speed + " km/h";

    switch (data.weather[0].main) {
      case "Clear":
        weatherIconEl.src = "Images/clear.png";
        break;
      case "Clouds":
        weatherIconEl.src = "Images/clouds.png";
        break;
      case "Rain":
        weatherIconEl.src = "Images/rain.png";
        break;
      case "Drizzle":
        weatherIconEl.src = "Images/drizzle.png";
        break;
      case "Mist":
        weatherIconEl.src = "Images/mist.png";
        break;
      case "snow":
        weatherIconEl.src = "Images/snow.png";
        break;
    }

    weatherEl.style.display = "block";
    errorEl.style.display = "none";
  }
}

searchBtnEl.addEventListener("click", () => {
  checkWeather(searchBoxEl.value);
});

searchBoxEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkWeather(searchBoxEl.value);
  }
});

searchBoxEl.focus();
