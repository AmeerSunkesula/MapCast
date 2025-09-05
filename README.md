
# MapCast

MapCast is an interactive, map-based weather web app. Users can click anywhere on the map or search global cities to instantly view current weather details, including temperature, humidity, wind speed, and live weather icons,powered by the OpenWeatherMap API!

## 🌍 Features

- **Interactive Map:** Quickly retrieve live weather by clicking on the map.
- **City Search with Suggestions:** As-you-type autocomplete and instant city weather results worldwide.
- **Live Weather Popup:** Displays weather icon, description, temperature, humidity, and wind speed.
- **Modern UI:** Clean, mobile-responsive design using Leaflet.js and OpenStreetMap tiles.
- **Tech Stack:** Node.js, Express, Axios, Leaflet, OpenWeatherMap API.


## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/AmeerSunkesula/MapCast.git
cd mapcast
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure API Key

1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
2. In `server.js`, replace `'your_API_Key'` with your valid OpenWeatherMap API key.
   - **OR** for better security, create a `.env` file and use environment variables.

### 4. Run the App

```bash
npm start
```

## MapCast will start on `http://localhost:3000` Open it on the browser.


## 📄 Project Structure

```
.
├── public/           # All client-side files (index.html, script.js, style.css)
│
├── server.js         # Express backend—handles API and serves static files
├── package.json      # Project & dependency metadata
├── package-lock.json # Exact package versions
├── .gitignore        # Git ignore rules
└── LICENSE           # MIT License
```


## 🔑 Usage

- **Search for a city:** Enter a city name in the search bar. Suggestions appear as you type—select or press Enter!
- **Click on the map:** Instantly see weather for any location.
- **Weather popup:** Displays city name, conditions, temp °C, humidity %, wind m/s, and an icon.


## 🛠️ Troubleshooting

- If weather isn’t loading, make sure your OpenWeatherMap API key is:
  - Correctly entered in `server.js`
  - Not restricted by OpenWeatherMap account settings

## 🖌️ Customization

- To style the app, edit `public/style.css`.
- To add more weather data (like forecast), extend the API usage in `server.js` and update `public/script.js`.


## 📦 Dependencies

- **express**: Backend server
- **axios**: API calls to OpenWeatherMap
- **leaflet**: Interactive mapping
- **OpenStreetMap Tiles:** Map baselayer

***

## 📜 License

This project is licensed under the [MIT License](./LICENSE).


## 🙌 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/)
- [Leaflet.js](https://leafletjs.com/)
- [OpenStreetMap](https://www.openstreetmap.org/)


**Enjoy using MapCast! Weather wherever you click.**
