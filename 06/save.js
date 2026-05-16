const fs = require("fs/promises");

const saveTask = (file, data) => {
	return fs.writeFile(file, JSON.stringify(data))
		.then(() => console.log("File saved"))
		.catch((error) => console.log("Failed to save file: - " + error.message));
}

module.exports = saveTask;