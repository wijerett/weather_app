

import "./styles.css";


const submitBtn = document.querySelector('#submitBtn');
const weatherBox = document.querySelector('.weatherBox');
const weatherDisplay = document.querySelector('.weatherDisplay');
var displayConditions = document.createElement('div');


submitBtn.addEventListener('click', event => {
  event.preventDefault();
  const userLocation = document.querySelector('#locationBox').value.trim();
  const getLocation = encodeURIComponent(userLocation);
  console.log(getLocation);
  getUserWeather(getLocation);
});



async function getUserWeather(location) {
  const userLocation = document.querySelector('#locationBox');

  displayConditions.classList.add('weatherDisplay');
  try {
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&include=days%2Ccurrent%2Calerts%2Cevents&key=5RE3K6EC7EHQ3DNEA6JKNRFEY&contentType=json`);
    const weatherData = await response.json();
    const current = weatherData['currentConditions'];
    const locationEntered = userLocation.value.trim();
    const capitalized = locationEntered.charAt(0).toUpperCase() + locationEntered.slice(1);
    displayConditions.textContent = `Location: ${capitalized}, Temp: ${current.temp}F, Conditions: ${current.conditions}`;
    console.log(current);
    weatherBox.appendChild(displayConditions);
    await loadWeatherIcon(current.conditions);
  } catch (error) {
    console.log(error);
  }
  userLocation.value = "";
};

function getIconName(condition) {
  const map = {
    'Clear': 'clear-day',
    'Partially cloudy': 'partly-cloudy-day',
    'Overcast': 'overcast-day',
    'Rain': 'rain',
    'Drizzle': 'drizzle',
    'Snow': 'snow',
    'Sleet': 'sleet',
    'Freezing Rain': 'freezing-rain',
    'Thunderstorm': 'thunderstorms',
    'Fog': 'fog',
    'Wind': 'wind',
    'Cloudy': 'cloudy',
  };
  return map[condition] ?? 'not-available';
}


async function loadWeatherIcon(condition) {
  const iconName = getIconName(condition);
  import(`@meteocons/svg/flat/${iconName}.svg`).then((module) => {
    const svgText = module.default;
    const iconContainer = document.createElement('div');
    iconContainer.classList.add('weather-icon');
    iconContainer.innerHTML = svgText;
    displayConditions.appendChild(iconContainer);
  })
}
