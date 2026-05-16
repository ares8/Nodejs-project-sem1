const fs = require("fs/promises");

const readTasks = (file) => {
	return fs.readFile(file, "utf-8")
		.then((data) => JSON.parse(data))
}

module.exports = readTasks;