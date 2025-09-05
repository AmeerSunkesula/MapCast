// Import required modules
const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Handle weather requests from the client
app.get('/weather', async (req, res) => {
    const { city, lat, lon } = req.query;
    const apiKey = 'your_API_Key'; // Your OpenWeatherMap API key goes here
    let url;

    // Build the correct API URL based on the query
    if (city) {
        url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    } else if (lat && lon) {
        url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    } else {
        // If neither city nor coordinates are provided, return an error
        return res.status(400).send('City name or coordinates are required');
    }

    try {
        // Fetch weather data from OpenWeatherMap
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        // If something goes wrong, log the error and send a message
        console.error("Error fetching weather data:", error);
        res.status(500).send(error.message);
    }
});

// Start the server and listen for requests
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});