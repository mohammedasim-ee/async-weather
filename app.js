const fs = require("fs").promises;
const EventEmitter = require("events");
const emitter = new EventEmitter();

async function fetchWeather() {
  const data = await fs.readFile("weather.json", "utf8");

  // Simulate delayed network using setTimeout
  return new Promise((resolve) => {
    setTimeout(() => {
      const weather = JSON.parse(data);
      emitter.emit("fetched", weather);
      resolve(weather);
    }, 1500);
  });
}

// Event listener
emitter.on("fetched", (weather) => {
  console.log("Weather data fetched successfully!\n");
});

// Main function using async/await
(async function displayWeather() {
  try {
    const weather = await fetchWeather();
    console.log(`City: ${weather.city}`);
    console.log(`Temperature: ${weather.temperature}°C`);
    console.log(`Condition: ${weather.condition}`);
  } catch (err) {
    console.error("Error reading weather data:", err.message);
  }
})();
