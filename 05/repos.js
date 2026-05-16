const axios = require('axios');

const getRepos = (userId) => {
	const url = `https://api.github.com/users/${userId}/repos`
	return axios.get(url)
		.then(response => response.data)
		.catch((error) => {
			console.log("Failed to read repositories data - " + error.message);
		})
}

module.exports = getRepos;