async function getWeather() {
    const city = document.getElementById("city").value.trim();

    const message = document.getElementById("message");

    message.textContent = "";

    if (city === "") {
        message.textContent = "Please enter a city name!";
        return;
    }

    try {
        // Step 1: Find the city coordinates
        const geoURL =
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(city) +
            "&count=1&language=en&format=json";

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            message.textContent = "City not found. Try another city.";
            return;
        }

        const place = geoData.results[0];

        const latitude = place.latitude;
        const longitude = place.longitude;

        // Step 2: Get weather information
        const weatherURL =
            "https://api.open-meteo.com/v1/forecast?latitude=" +
            latitude +
            "&longitude=" +
            longitude +
            "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code" +
            "&hourly=temperature_2m,precipitation_probability" +
            "&daily=temperature_2m_max,temperature_2m_min,weather_code" +
            "&forecast_days=7&timezone=auto";

        const weatherResponse = await fetch(weatherURL);
        const data = await weatherResponse.json();

        const current = data.current;

        // Step 3: Display current weather
        document.getElementById("cityName").textContent =
            place.name + ", " + place.country;

        document.getElementById("temperature").textContent =
            Math.round(current.temperature_2m) + "°C";

        document.getElementById("humidity").textContent =
            current.relative_humidity_2m + "%";

        document.getElementById("wind").textContent =
            current.wind_speed_10m + " km/h";

        document.getElementById("condition").textContent =
            getCondition(current.weather_code);

        document.getElementById("weatherIcon").textContent =
            getWeatherIcon(current.weather_code);

        message.textContent = "Weather updated successfully!";

    } catch (error) {
        message.textContent =
            "Unable to load weather. Please try again.";
    }
}


// Convert weather codes into descriptions
function getCondition(code) {
    if (code === 0) return "Clear Sky";

    if ([1, 2, 3].includes(code)) return "Cloudy";

    if ([45, 48].includes(code)) return "Foggy";

    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
        return "Rainy";

    if ([71, 73, 75, 77, 85, 86].includes(code))
        return "Snowy";

    if ([95, 96, 99].includes(code))
        return "Thunderstorm";

    return "Weather information";
}


// Display suitable weather icons
function getWeatherIcon(code) {
    if (code === 0) return "☀️";

    if ([1, 2, 3].includes(code)) return "☁️";

    if ([45, 48].includes(code)) return "🌫️";

    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code))
        return "🌧️";

    if ([71, 73, 75, 77, 85, 86].includes(code))
        return "❄️";

    if ([95, 96, 99].includes(code))
        return "⛈️";

    return "🌤️";
}
