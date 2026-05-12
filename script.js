// weather app
// html , css , js and bootstrap
// concepts -- async js external api fetch data from an API
const api_key = "4bf79fb1111b732a606131de8a661eee";
const base_url = "https://api.openweathermap.org/data/2.5/weather?q=";
const units = "metric";

async function getWeather(city) {
    try {
        const response = await fetch(`${base_url}${encodeURIComponent(city)}&appid=${api_key}&units=${units}`);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        updateWeatherUI(data);
    } catch (error) {
        console.error("Error fetching weather:", error);
        alert("Unable to load weather data. Check the city name or your API key.");
    }
}

function updateWeatherUI(data) {
    const weatherImage = document.querySelector(".weather-icon");
    const tempEl = document.querySelector(".temp");
    const cityEl = document.querySelector(".city");
    const humidityEl = document.querySelector(".humidity");
    const windEl = document.querySelector(".wind");

    if (!data || !data.main || !data.weather) {
        return;
    }

    tempEl.textContent = `${Math.round(data.main.temp)}°C`;
    cityEl.textContent = data.name;
    humidityEl.textContent = `${data.main.humidity}%`;
    windEl.textContent = `${Math.round(data.wind.speed)} km/h`;

    weatherImage.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weatherImage.alt = data.weather[0].description;
}

const searchForm = document.querySelector(".search form");
searchForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const input = document.querySelector(".search input[type=search]");
    const city = input.value.trim();
    if (city) {
        getWeather(city);
    }
});

getWeather("Nairobi"); 