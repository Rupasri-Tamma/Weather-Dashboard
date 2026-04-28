// =============================================
//  SkyWatch Weather Dashboard — script.js
// =============================================

// --- Dummy Weather Data ---
const weatherData = {
  "new york":    { city: "New York",      temp: 18,  condition: "Partly Cloudy",  emoji: "⛅", humidity: "62%",  wind: "14 km/h", feelsLike: 16, visibility: "12 km" },
  "london":      { city: "London",        temp: 12,  condition: "Overcast",        emoji: "☁️", humidity: "80%",  wind: "20 km/h", feelsLike: 9,  visibility: "8 km"  },
  "tokyo":       { city: "Tokyo",         temp: 22,  condition: "Sunny",           emoji: "☀️", humidity: "55%",  wind: "8 km/h",  feelsLike: 23, visibility: "18 km" },
  "paris":       { city: "Paris",         temp: 15,  condition: "Light Rain",      emoji: "🌧️", humidity: "75%",  wind: "17 km/h", feelsLike: 13, visibility: "6 km"  },
  "dubai":       { city: "Dubai",         temp: 38,  condition: "Sunny & Hot",     emoji: "🌞", humidity: "30%",  wind: "12 km/h", feelsLike: 42, visibility: "20 km" },
  "sydney":      { city: "Sydney",        temp: 25,  condition: "Clear Sky",       emoji: "🌤️", humidity: "50%",  wind: "10 km/h", feelsLike: 26, visibility: "15 km" },
  "mumbai":      { city: "Mumbai",        temp: 32,  condition: "Humid & Hazy",    emoji: "🌫️", humidity: "88%",  wind: "6 km/h",  feelsLike: 37, visibility: "4 km"  },
  "delhi":       { city: "Delhi",         temp: 35,  condition: "Hot & Sunny",     emoji: "☀️", humidity: "40%",  wind: "9 km/h",  feelsLike: 38, visibility: "10 km" },
  "berlin":      { city: "Berlin",        temp: 9,   condition: "Windy",           emoji: "💨", humidity: "68%",  wind: "32 km/h", feelsLike: 5,  visibility: "14 km" },
  "moscow":      { city: "Moscow",        temp: -3,  condition: "Snowfall",        emoji: "❄️", humidity: "85%",  wind: "22 km/h", feelsLike: -8, visibility: "3 km"  },
  "toronto":     { city: "Toronto",       temp: 5,   condition: "Cloudy",          emoji: "🌥️", humidity: "72%",  wind: "18 km/h", feelsLike: 2,  visibility: "10 km" },
  "singapore":   { city: "Singapore",     temp: 30,  condition: "Thunderstorm",    emoji: "⛈️", humidity: "90%",  wind: "15 km/h", feelsLike: 35, visibility: "5 km"  },
  "cairo":       { city: "Cairo",         temp: 36,  condition: "Dry & Sunny",     emoji: "🌞", humidity: "22%",  wind: "11 km/h", feelsLike: 38, visibility: "22 km" },
  "los angeles": { city: "Los Angeles",   temp: 27,  condition: "Mostly Sunny",    emoji: "🌈", humidity: "45%",  wind: "7 km/h",  feelsLike: 28, visibility: "16 km" },
  "chicago":     { city: "Chicago",       temp: 10,  condition: "Windy & Cold",    emoji: "💨", humidity: "60%",  wind: "40 km/h", feelsLike: 5,  visibility: "11 km" },
  "beijing":     { city: "Beijing",       temp: 14,  condition: "Smoggy",          emoji: "🌫️", humidity: "65%",  wind: "10 km/h", feelsLike: 13, visibility: "3 km"  },
  "bangalore":   { city: "Bangalore",     temp: 26,  condition: "Pleasant",        emoji: "🌤️", humidity: "60%",  wind: "8 km/h",  feelsLike: 27, visibility: "14 km" },
  "miami":       { city: "Miami",         temp: 31,  condition: "Sunny & Humid",   emoji: "☀️", humidity: "78%",  wind: "12 km/h", feelsLike: 34, visibility: "18 km" },
  "amsterdam":   { city: "Amsterdam",     temp: 11,  condition: "Light Drizzle",   emoji: "🌦️", humidity: "82%",  wind: "19 km/h", feelsLike: 8,  visibility: "7 km"  },
  "seoul":       { city: "Seoul",         temp: 17,  condition: "Partly Cloudy",   emoji: "⛅", humidity: "58%",  wind: "13 km/h", feelsLike: 16, visibility: "12 km" },
};

// Popular cities shown as chips
const popularCities = ["New York", "London", "Tokyo", "Paris", "Dubai", "Sydney", "Mumbai"];

// State
let currentTempC = null;
let currentUnit  = 'C';

// ---- DOM References ----
const cityInput    = document.getElementById('cityInput');
const searchBtn    = document.getElementById('searchBtn');
const weatherCard  = document.getElementById('weatherCard');
const placeholder  = document.getElementById('placeholder');
const weatherResult= document.getElementById('weatherResult');
const weatherError = document.getElementById('weatherError');

// ---- Render City Chips ----
function renderChips() {
  const container = document.getElementById('cityChips');
  popularCities.forEach(name => {
    const chip = document.createElement('button');
    chip.className = 'chip';
    chip.textContent = name;
    chip.addEventListener('click', () => {
      cityInput.value = name;
      searchWeather();
    });
    container.appendChild(chip);
  });
}

// ---- Show / Hide States ----
function showState(state) {
  placeholder.style.display    = 'none';
  weatherResult.style.display  = 'none';
  weatherError.style.display   = 'none';
  weatherCard.style.alignItems = 'stretch';

  if (state === 'placeholder') {
    placeholder.style.display    = 'flex';
    weatherCard.style.alignItems = 'center';
    weatherCard.style.justifyContent = 'center';
  } else if (state === 'result') {
    weatherResult.style.display = 'block';
  } else if (state === 'error') {
    weatherError.style.display  = 'flex';
    weatherCard.style.alignItems = 'center';
    weatherCard.style.justifyContent = 'center';
  }
}

// ---- Temperature Conversion ----
function toFahrenheit(c) { return Math.round(c * 9 / 5 + 32); }

function switchUnit(unit) {
  if (currentTempC === null) return;
  currentUnit = unit;
  const tempEl     = document.getElementById('tempValue');
  const celsiusBtn = document.getElementById('celsiusBtn');
  const fahrenheitBtn = document.getElementById('fahrenheitBtn');
  const feelsEl    = document.getElementById('feelsLike');
  const data       = weatherData[cityInput.value.trim().toLowerCase()];

  if (unit === 'C') {
    tempEl.textContent = `${currentTempC}°`;
    if (data) feelsEl.textContent = `${data.feelsLike}°C`;
    celsiusBtn.classList.add('active');
    fahrenheitBtn.classList.remove('active');
  } else {
    tempEl.textContent = `${toFahrenheit(currentTempC)}°`;
    if (data) feelsEl.textContent = `${toFahrenheit(data.feelsLike)}°F`;
    fahrenheitBtn.classList.add('active');
    celsiusBtn.classList.remove('active');
  }
}

// ---- Main Search ----
function searchWeather() {
  const query = cityInput.value.trim();
  if (!query) {
    cityInput.focus();
    cityInput.classList.add('shake');
    setTimeout(() => cityInput.classList.remove('shake'), 400);
    return;
  }

  const key  = query.toLowerCase();
  const data = weatherData[key];

  if (data) {
    currentTempC = data.temp;
    currentUnit  = 'C';

    // Populate DOM
    document.getElementById('cityName').textContent    = data.city;
    document.getElementById('weatherTime').textContent = getCurrentTime();
    document.getElementById('weatherEmoji').textContent= data.emoji;
    document.getElementById('tempValue').textContent   = `${data.temp}°`;
    document.getElementById('weatherDesc').textContent = data.condition;
    document.getElementById('humidity').textContent    = data.humidity;
    document.getElementById('wind').textContent        = data.wind;
    document.getElementById('feelsLike').textContent   = `${data.feelsLike}°C`;
    document.getElementById('visibility').textContent  = data.visibility;

    // Reset unit buttons
    document.getElementById('celsiusBtn').classList.add('active');
    document.getElementById('fahrenheitBtn').classList.remove('active');

    // Update card border accent
    weatherCard.style.borderColor = 'rgba(200,169,110,0.35)';
    weatherCard.style.boxShadow   = '0 0 0 1px rgba(200,169,110,0.2), 0 12px 50px rgba(0,0,0,0.35)';

    showState('result');
  } else {
    document.getElementById('errorCity').textContent = query;
    weatherCard.style.borderColor = 'rgba(224,112,112,0.3)';
    weatherCard.style.boxShadow   = '0 0 0 1px rgba(224,112,112,0.15)';
    showState('error');
  }
}

// ---- Helpers ----
function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    + ' · '
    + now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

// ---- Events ----
searchBtn.addEventListener('click', searchWeather);
cityInput.addEventListener('keydown', e => { if (e.key === 'Enter') searchWeather(); });

// Shake CSS (injected)
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-6px); }
    40%      { transform: translateX(6px); }
    60%      { transform: translateX(-4px); }
    80%      { transform: translateX(4px); }
  }
  .shake { animation: shake 0.4s ease; border-color: rgba(224,112,112,0.6) !important; }
  .weather-error { flex-direction: column; gap: 8px; }
  .weather-hidden { display: flex; flex-direction: column; align-items: center; }
`;
document.head.appendChild(shakeStyle);

// ---- Init ----
renderChips();
showState('placeholder');
