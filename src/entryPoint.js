import "./styles.css";
import { greeting } from "./greeting.js";

console.log(greeting);

class Weather {
  constructor(
    location,
    temp,
    humidity,
    description,
    time,
    windSpeed,
  ) {
    this.location = location;
    this.tempF = temp;
    this.tempC = temp;
    this.humidity = humidity;
    this.description = description;
    this.time = time;
    this.windSpeed = windSpeed;
  }
}

const form = document.querySelector("form");
const searchBar = document.querySelector("#searchBar");
function getCard() {
  return document.querySelector(".card");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  weatherAPI()
    .then((data) => handleData(data))
    .catch((error) => console.log(error));
});

async function weatherAPI() {
  const key = "9YPAUE2R9QVYEEW5KHG6ZQTG6";
  const location = searchBar.value;
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?key=${key}`;

  const response = await fetch(url);
  const data = await response.json();
  console.log(data);

  return data;
}

function handleData(data) {
  const weatherData = new Weather(
    data.resolvedAddress,
    data.currentConditions.temp,
    data.currentConditions.humidity,
    data.description,
    data.currentConditions.datetime,
    data.currentConditions.windspeed,
  );
  deleteLastInformation();
  showInformation(weatherData);
}

function deleteLastInformation() {
  const card = getCard();
  if (!card) return;
  card.remove();
}

function showInformation(weatherData) {
  const card = document.createElement("div");
  form.insertAdjacentElement("afterend", card);
  card.innerHTML = `
      <div class="card">
        <div class="temp-flex">
          <div class="temperature">${weatherData.tempF} F</div>
          <div class="location">${weatherData.location}</div>
        </div>
        <div class="humidity">${weatherData.humidity}% Humidity</div>
        <div class="wind">${weatherData.windSpeed}Km/h</div>
        <time>${weatherData.time}</time>
        <div class="description">${weatherData.description}</div>
      </div>
    `;
}
