// Set up the map and API key
let map;
let apiKey = '466570f47de392192e256607648f8d88'; // Your OpenWeatherMap API key goes here

const mapUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

// Wait until the page is fully loaded before running the map and search setup
document.addEventListener('DOMContentLoaded', () => {
    // Start the map centered on New York City
    map = L.map('map').setView([40.7128, -74.0060], 13);

    // Add the map tiles and show attribution
    L.tileLayer(mapUrl, {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);

    // When the user clicks on the map, show weather for that spot
    map.on('click', async (e) => {
        const { lat, lng } = e.latlng;
        await getWeatherByCoordinates(lat, lng);
    });

    // Set up the search bar and button
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    
    // Create the suggestions dropdown if it doesn't exist
    let suggestionsContainer = document.querySelector('.suggestions');
    if (!suggestionsContainer) {
        suggestionsContainer = document.createElement('div');
        suggestionsContainer.className = 'suggestions';
        document.querySelector('.search-bar-container').appendChild(suggestionsContainer);
    }

    // Debounce user input to avoid too many API calls
    let debounceTimeout;
    searchInput.addEventListener('input', async () => {
        clearTimeout(debounceTimeout);
        const query = searchInput.value.trim();
        if (query.length < 2) {
            suggestionsContainer.innerHTML = '';
            suggestionsContainer.style.display = 'none';
            return;
        }
        debounceTimeout = setTimeout(async () => {
            const suggestions = await fetchCitySuggestions(query);
            renderSuggestions(suggestions, suggestionsContainer, searchInput);
        }, 250);
    });

    // Hide suggestions if user clicks outside
    document.addEventListener('click', (e) => {
        if (!suggestionsContainer.contains(e.target) && e.target !== searchInput) {
            suggestionsContainer.style.display = 'none';
        }
    });

    // When the search button is clicked, search for the city
    searchButton.addEventListener('click', async () => {
        const city = searchInput.value.trim();
        if (city) {
            suggestionsContainer.style.display = 'none';
            await searchCityWeather(city);
        }
    });
    // Handle keyboard navigation and enter key for suggestions
    searchInput.addEventListener('keydown', async (e) => {
        const items = Array.from(suggestionsContainer.querySelectorAll('.suggestion-item'));
        let activeIndex = items.findIndex(item => item.classList.contains('active'));
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (items.length) {
                if (activeIndex >= 0) items[activeIndex].classList.remove('active');
                activeIndex = (activeIndex + 1) % items.length;
                items[activeIndex].classList.add('active');
                items[activeIndex].scrollIntoView({ block: 'nearest' });
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (items.length) {
                if (activeIndex >= 0) items[activeIndex].classList.remove('active');
                activeIndex = (activeIndex - 1 + items.length) % items.length;
                items[activeIndex].classList.add('active');
                items[activeIndex].scrollIntoView({ block: 'nearest' });
            }
        } else if (e.key === 'Enter') {
            if (activeIndex >= 0 && items[activeIndex]) {
                items[activeIndex].click();
                e.preventDefault();
            } else {
                const city = searchInput.value.trim();
                if (city) {
                    suggestionsContainer.style.display = 'none';
                    await searchCityWeather(city);
                }
            }
        }
    });
});

// Get city suggestions from Nominatim API as the user types
async function fetchCitySuggestions(query) {
    try {
        const url = `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(query)}&format=json&addressdetails=1&limit=6`;
        const response = await fetch(url, { headers: { 'Accept-Language': 'en' } });
        if (!response.ok) return [];
        const data = await response.json();
        return data.map(item => ({
            display: item.display_name,
            lat: item.lat,
            lon: item.lon
        }));
    } catch {
        return [];
    }
}

// Show the suggestions in the dropdown below the search bar
function renderSuggestions(suggestions, container, input) {
    if (!suggestions.length) {
        container.innerHTML = '';
        container.style.display = 'none';
        return;
    }
    container.innerHTML = '';
    suggestions.forEach(suggestion => {
        const div = document.createElement('div');
        div.className = 'suggestion-item';
        div.textContent = suggestion.display;
        // When a suggestion is clicked, fill the input and search for weather
        div.addEventListener('mousedown', async (e) => {
            e.preventDefault();
            input.value = suggestion.display;
            container.style.display = 'none';
            await searchCityWeather(suggestion.display, suggestion.lat, suggestion.lon);
        });
        container.appendChild(div);
    });
    container.style.display = 'block';
}

// Get weather for a specific latitude and longitude
async function getWeatherByCoordinates(lat, lon) {
    try {
        const response = await fetch(`/weather?lat=${lat}&lon=${lon}`);
        const data = await response.json();
        displayWeather(data, lat, lon);
    } catch (error) {
        console.error("Error fetching weather by coordinates:", error);
    }
}

// Search for weather by city name or coordinates
async function searchCityWeather(city, lat, lon) {
    try {
        let data, latitude, longitude;
        if (lat && lon) {
            latitude = lat;
            longitude = lon;
            const response = await fetch(`/weather?lat=${latitude}&lon=${longitude}`);
            if (!response.ok) throw new Error('City not found');
            data = await response.json();
        } else {
            const response = await fetch(`/weather?city=${encodeURIComponent(city)}`);
            if (!response.ok) throw new Error('City not found');
            data = await response.json();
            latitude = data.coord.lat;
            longitude = data.coord.lon;
        }
        map.setView([latitude, longitude], 13);
        displayWeather(data, latitude, longitude);
    } catch (error) {
        alert('City not found. Please try another search.');
    }
}

// Show the weather popup on the map at the given location
function displayWeather(data, lat, lon) {
    const weatherDescription = data.weather[0].description;
    const temperature = data.main.temp;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const locationName = data.name; // Name of the location from weather data

    const weatherIconCode = data.weather[0].icon;
    const weatherIconUrl = `https://openweathermap.org/img/w/${weatherIconCode}.png`;

    const popupContent = `
        <div class="weather-popup">
            <img src="${weatherIconUrl}" alt="${weatherDescription}">
            <div class="weather-details">
                <h2>${locationName}</h2>
                <p>${weatherDescription}</p>
                <p>Temperature: ${temperature}°C</p>
                <p>Humidity: ${humidity}%</p>
                <p>Wind Speed: ${windSpeed} m/s</p>
            </div>
        </div>
    `;

    L.popup({
            maxWidth: 400
        }) // Limit the popup width for better appearance
        .setLatLng([lat, lon])
        .setContent(popupContent)
        .openOn(map);
}