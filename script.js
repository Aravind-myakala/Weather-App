const apiKey = "9497c995321d6dd89dcb1bc4f1db57bd";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const loading = document.getElementById("loading");

const cityName = document.getElementById("city");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const icon = document.getElementById("icon");

function showLoader() { loading.classList.remove("hidden"); }
function hideLoader() { loading.classList.add("hidden"); }

async function getWeather(city) {
  if (!city) return alert("Enter a city!");

  showLoader();
  
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.cod === "404") {
    cityName.textContent = "City Not Found ❌";
    hideLoader();
    return;
  }

  updateWeatherUI(data);
  hideLoader();
}

function updateWeatherUI(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  temp.textContent = `${Math.round(data.main.temp)}°C`;
  desc.textContent = data.weather[0].description;
  humidity.textContent = `Humidity: ${data.main.humidity}%`;
  wind.textContent = `Wind: ${data.wind.speed} km/h`;

  icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  updateBackground(data.weather[0].main);
}

function updateBackground(condition) {
  condition = condition.toLowerCase();
  
  if (condition.includes("cloud"))
    document.body.style.background = "linear-gradient(to bottom, #90a4ae, #cfd8dc)";
  else if (condition.includes("rain"))
    document.body.style.background = "linear-gradient(to bottom, #4a6fa5, #8ea6c1)";
  else if (condition.includes("clear"))
    document.body.style.background = "linear-gradient(to bottom, #57a6ff, #eaf6ff)";
  else
    document.body.style.background = "linear-gradient(to bottom, #7ac5ff, #eaf6ff)";
}

// Events
searchBtn.addEventListener("click", () => getWeather(cityInput.value));
cityInput.addEventListener("keyup", e => { if (e.key === "Enter") getWeather(cityInput.value); });

locationBtn.addEventListener("click", () => {
  navigator.geolocation.getCurrentPosition(pos => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;
    reverseGeocode(lat, lon);
  });
});

// Reverse Geocoding
async function reverseGeocode(lat, lon) {
  const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
  const res = await fetch(url);
  const data = await res.json();
  getWeather(data.city || data.locality || data.principalSubdivision);
}


