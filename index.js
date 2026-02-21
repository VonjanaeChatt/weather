let apiKey = "REPLACE_WITH_KEY";

function getApiUrl(city) {
  return `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=imperial`;
}

function showTemperature(response) {
  let temperature = response.data.main.temp;
  let cityName = response.data.name;

  let temperatureElement = document.querySelector("#current-temp");
  temperatureElement.innerHTML = `Current: ${Math.round(temperature)}°F`;

  let cityElement = document.querySelector("#current-city");
  cityElement.innerHTML = `Currently ${Math.round(temperature)}° in ${cityName}`;
}

function search(event) {
  event.preventDefault();
  let searchInputElement = document.querySelector("#search-input");
  let city = searchInputElement.value.trim();
  if (city === "") return; // prevent empty search

  let apiUrl = getApiUrl(city);
  axios.get(apiUrl)
    .then(showTemperature)
    .catch(error => {
      alert("City not found or API error. Please try again.");
      console.error(error);
    });
}

let searchForm = document.querySelector("#search-form");
searchForm.addEventListener("submit", search);

function formatDate(date) {
  let hours = date.getHours();
  let minutes = date.getMinutes();
  if (hours < 10) hours = `0${hours}`;
  if (minutes < 10) minutes = `0${minutes}`;
  let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  let day = days[date.getDay()];
  return `${day} ${hours}:${minutes}`;
}

let currentDateElement = document.querySelector("#current-date-time");
currentDateElement.innerHTML = formatDate(new Date());