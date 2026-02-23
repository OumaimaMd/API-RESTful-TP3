const API_KEY = "6f6541a76ee1e0e196e450dece5ae8d8";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather?appid=" + API_KEY + "&q=";

function getWeatherData(city, callback) {
  const url = BASE_URL + city;

  fetch(url)
    .then((res) => res.json())
    .then((weatherData) => callback(null, weatherData))
    .catch((error) => callback(error, null));
}
getWeatherData("Sousse", function (error, data) {
  if (error) {
    console.log("Erreur :", error);
  } else {
    console.log("Description :", data.weather[0].description);
    console.log("Température :", data.main.temp);
    console.log("Humidité :", data.main.humidity);
  }
});
//Open Library
function getBookData() {
  fetch("https://openlibrary.org/search.json?q=harry+potter")
    .then(res => res.json())
    .then(data => {
      console.log("Open Library");
      console.log("Titre :", data.docs[0].title);
      console.log("Auteur :", data.docs[0].author_name[0]);
    })
    .catch(error => {
      console.log("Erreur :", error);
    });
}
getBookData();
//Nasa
function getNasaData() {
  fetch("https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY")
    .then(res => res.json())
    .then(data => {
      console.log("NASA API");
      console.log("Titre :", data.title);
      console.log("Date :", data.date);
      console.log("Image URL :", data.url);
    })
    .catch(error => {
      console.log("Erreur :", error);
    });
}
getNasaData();
//RandomUser
function getRandomUser() {
  fetch("https://randomuser.me/api/")
    .then(res => res.json())
    .then(data => {
      console.log("Random User");
      console.log("Nom :", data.results[0].name.first);
      console.log("Prénom :", data.results[0].name.last);
      console.log("Email :", data.results[0].email);
      console.log("Pays :", data.results[0].location.country);
    })
    .catch(error => {
      console.log("Erreur :", error);
    });
}
getRandomUser();