const axios = require('axios');

const getWeather = (location) => {
	const url = `https://api.openweathermap.org/data/2.5/weather?appid=0ed761300a2725ca778c07831ae64d6e&q=${location}`
	return axios.get(url)
		.then(response => response.data)
		.catch((error) => {
			console.log('Failed to read weather data - ' + error.message);
		})
}

module.exports = getWeather;