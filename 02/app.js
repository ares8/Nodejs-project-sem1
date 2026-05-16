// Napisz aplikację która przyjmuje w parametrze uruchamiania ciąg znaków a następnie wyświetli go w kolorach tęczy. Wykorzystaj moduł colors (https://www.npmjs.com/package/colors) w wersji 1.3.2!. Pamiętaj o obsłudze błędów.
// Sposób obsługi parametrów wejściowych jest dowolny (w kodzie rozwiązania należy dodać komentarz z przykładowym wywołaniem).
// ---------------------------------------------------------------------

// Instalacja zależności:
//   npm install

// Przykłady uruchomienia:
//   node app.js tekst
//   node app.js "dowolny tekst"


const yargs = require("yargs");
const colors = require("colors");

yargs.command("$0 <text>", "Displays text in a rainbow color", (yargs) => {
  yargs.positional("text", {
    describe: "Any argument of type 'string'"
  })
}, (argv) => {
  if (typeof argv.text !== "string") {
    console.log("The argument is not of type 'string'")
  } else if (argv.text.trim().length === 0) {
    console.log("No text to display")
  } else {
    console.log(argv.text.rainbow)
  }
})
  .strict(true)
  .help()
  .hide("help")
  .hide("version")
  .argv