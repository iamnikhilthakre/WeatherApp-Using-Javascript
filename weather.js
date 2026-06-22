const API_KEY = '7514733d51f1d73655eddbca646e91d7';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherInfo = document.getElementById('weatherInfo');
const errorMsg = document.getElementById('errorMsg');

function getCurrentDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
}

async function getWeather(city) {
    try {
        const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || 'City not found');
        }
        return data;
    } catch (error) {
        throw error;
    }
}

function displayWeather(data) {
    document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('date').textContent = getCurrentDate();
    document.getElementById('temp').textContent = Math.round(data.main.temp);
    document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    document.getElementById('description').textContent = data.weather[0].description;
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${data.wind.speed} m/s`;
    document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
    
    weatherInfo.style.display = 'block';
    errorMsg.style.display = 'none';
}

function showError(message) {
    weatherInfo.style.display = 'none';
    errorMsg.style.display = 'block';
    errorMsg.querySelector('p').textContent = message || 'City not found. Please try again.';
}

searchBtn.addEventListener('click', async () => {
    const city = cityInput.value.trim();
    if (!city) return;
    
    try {
        const weatherData = await getWeather(city);
        displayWeather(weatherData);
    } catch (error) {
        console.error('Weather API Error:', error);
        showError(error.message);
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});
