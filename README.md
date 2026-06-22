# Weather App

A beautiful, responsive weather application that provides real-time weather information for any city worldwide.

## Features

- 🌤️ Real-time weather data from OpenWeatherMap API
- 📱 Fully responsive design (mobile-friendly)
- 🎨 Modern UI with gradient colors
- ⚡ Fast and lightweight
- 🔍 Search weather by city name (click or press Enter)
- 📊 Display temperature, humidity, wind speed, and pressure
- 🖼️ Weather icons for different conditions
- ✨ Error handling for invalid city names

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- An API key from OpenWeatherMap (free)

### Installation

1. **Get your free API key** from [OpenWeatherMap](https://openweathermap.org/api)
2. **Clone or download** this repository
3. **Configure your API key:**
   Open `weather.js` and replace the API key placeholder with your actual key:
   ```javascript
   const API_KEY = 'your_actual_api_key_here';
   ```
4. **Run the app:**
   - Simply open `index.html` in your web browser, or
   - Start a local server (e.g., `python -m http.server 8000` and visit http://localhost:8000)

## Usage

1. Type the name of a city in the search box
2. Click the search button or press Enter
3. View the current weather information

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients, flexbox, grid
- **JavaScript (ES6+)** - Asynchronous programming with fetch API
- **OpenWeatherMap API** - Real-time weather data

## Screenshot

<img width="440" height="528" alt="Screenshot 2026-06-22 112550" src="https://github.com/user-attachments/assets/2f73f41d-4961-412e-a326-9e2e484b8b6f" />


## Project Structure

```
WeatherApi/
├── index.html      # Main HTML file
├── style.css       # Styling
├── weather.js      # JavaScript logic and API integration
└── README.md       # This file
```

## License

MIT License - feel free to use this project for learning or your portfolio!
