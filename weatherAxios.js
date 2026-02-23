const axios = require("axios");

const API_KEY = "6f6541a76ee1e0e196e450dece5ae8d8";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather?appid=" + API_KEY + "&units=metric&lang=fr&q=";

function getWeatherData(city) {
  axios.get(BASE_URL + city)
    .then(response => {
      const data = response.data;
      console.log("Description :", data.weather[0].description);
      console.log("Température :", data.main.temp);
      console.log("Humidité :", data.main.humidity);
    })
    .catch(error => {
      console.log("Erreur :", error);
    });
}

getWeatherData("Sousse");