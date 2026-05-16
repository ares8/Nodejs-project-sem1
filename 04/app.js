// Napisz aplikację która odczyta z pliku data.json liczbę oraz nazwę pliku, a następnie:
// - pobierze z API informacje o danej liczbie (https://lukaszuk.net/numbers.php?number={number}, np https://lukaszuk.net/numbers.php?number=1)
// - informacje pobrane z API zapisze w pliku o pobranej wcześniej nazwie
// ----------------------------------------------------------------

// Instalacja zależności:
//   npm install

// Uruchomienie:
//   node app.js


const axios = require("axios");
const fs = require("fs/promises");

const file = "data.json";

const readData = (file) => {
  return fs.readFile(file, "utf-8")
    .then((data) => JSON.parse(data))
}

const getNumberInfo = (num) => {
  const url = `https://lukaszuk.net/numbers.php?number=${num}`;
  return axios.get(url)
    .then(response => response.data)
}

const saveFile = (filename, data) => {
  return fs.writeFile(filename, JSON.stringify(data))
    .then(() => console.log("File saved"))
}

let number;
let filename;

function isIntegerFromString(value) {
  return (typeof value === "string"
    && value.trim() !== ""
    && Number.isInteger(Number(value)))
}

readData(file)
  .then((data) => {
    if (typeof data?.number === "number" && Number.isInteger(data?.number)) {
      number = data.number;
    } else if (isIntegerFromString(data?.number)) {
      number = data.number.trim();
    } else {
      console.log(`No integer in the file '${file}'. The server has information only on integers.`);
    }

    if (typeof data?.filename === "string" && data?.filename?.trim() !== "") {
      const fileExt = data.filename.trim().slice(-5);
      if (fileExt === ".json") {
        filename = data.filename.trim();
      } else {
        filename = `${data.filename.trim()}.json`;
      }
    } else if (typeof data?.filename === "number") {
      filename = data.filename + ".json";
    } else {
      console.log(`No filename in the file '${file}'.`);
    }

    if ((number || number === 0) && filename) {
      return getNumberInfo(number)
    } else {
      process.exit(1);
    }
  })
  .then((data) => saveFile(filename, data)
  )
  .then(() => {
    console.log("The information is about the number: " + number);
  })
  .catch(error => console.log('Error - ' + error.message));

