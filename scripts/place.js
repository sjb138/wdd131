// STATIC WEATHER VALUES

const temperature = 30;
const windSpeed = 10;


// WIND CHILL CALCULATION

function calculateWindChill(temp, speed) {
    return 13.12 + (0.6215 * temp) - (11.37 * Math.pow(speed, 0.16)) + (0.3965 * temp * Math.pow(speed, 0.16));
}


// DISPLAY CURRENT YEAR

document.querySelector("#current-year").textContent =
    new Date().getFullYear();


// DISPLAY LAST MODIFIED DATE

document.querySelector("#last-modified").textContent =
    document.lastModified;


// WIND CHILL CONDITIONS

const windChillElement = document.querySelector("#wind-chill");

if (temperature <= 10 && windSpeed > 4.8) {

    windChillElement.textContent =
        calculateWindChill(temperature, windSpeed).toFixed(1) + " °C";

} else {

    windChillElement.textContent = "N/A";

}