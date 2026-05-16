// Napisz program który wypisze szczegóły pliku z własnym kodem źródłowym.
// Wypisywane informacje:
// - czas utworzenia
// - czas modyfikacji
// - rozmiar
// Program powinien działać poprawnie także po zmianie nazwy i lokalizacji pliku - bez zmiany kodu źródłowego!
// --------------------------------------------------------------

// Przykłady uruchomienia:
//   node app.js 

// po zmianie nazwy app.js na app2.js
//   node app2.js 


const fs = require("fs/promises");

fs.stat(__filename)
  .then(data => {
    console.log(`File '${__filename}' details:`)
    console.log(" - creation time: " + data.birthtime);
    console.log(" - modyfication time: " + data.mtime);
    console.log(" - size: " + data.size + " B");
  })
  .catch((error) => {
    console.log("Error: " + error.message)
  })
