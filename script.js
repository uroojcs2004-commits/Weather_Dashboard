const apiKey = "ebc50eb25af8de66eece998d174451ef"

const cityInput = document.getElementById("cityInput")
const searchBtn = document.getElementById("searchBtn")

const cityName = document.getElementById("cityName")
const temp = document.getElementById("temp")
const condition = document.getElementById("condition")
const humidity = document.getElementById("humidity")
const error = document.getElementById("error")


// Event Listener
searchBtn.addEventListener("click", getWeather);


// Enter Key Support
cityInput.addEventListener("keypress", function(e) {
    if(e.key === "Enter") {
        getWeather();
    }
});


// Fetch Weather Data 
async function getWeather() {
    const city = cityInput.value;

    if(city === "") {
        error.textContent = "Please enter city name";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    try {
        const response = await fetch(url)
        if(!response.ok) {
            throw new Error("City not found")
        }

        const data = await response.json();

        //Dom Update
        cityName.textContent = `City: ${data.name}`;
        temp.textContent = `Temperature: ${data.main.temp}\u00B0C`;
        condition.textContent = `Condition: ${data.weather[0].description}`;
        humidity.textContent = `Humidity: ${data.main.humidity}%`;

        error.textContent = "";
    }

    catch (err) {
        error.textContent = err.message;
        cityName.textContent = "";
        temp.textContent = "";
        condition.textContent = "";
        humidity.textContent = "";
    }

    cityInput.value = ""
}

