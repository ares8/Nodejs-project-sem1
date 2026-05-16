const axios = require('axios');

const getUser = (userId) => {
	const url = `https://api.github.com/users/${userId}`
	return axios.get(url)
		.then(response => response.data)
		.catch((error) => {
			console.log('Failed to read user data - ' + error.message);
		})
}

module.exports = getUser;