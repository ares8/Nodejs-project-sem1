// Stwórz aplikację która pobierze z GitHuba informacje o użytkowniku i jego repozytoriach. Dodatkowo sprawdź aktualną pogodę w lokalizacji użytkownika.
// - w parametrach uruchomienia jest podawany login użytkownika oraz opcjonalnie informacja czy wyświetlać liczbę śledzących użytkownika, sposób obsługi parametrów wejściowych jest dowolny (w kodzie rozwiązania należy dodać komentarz z przykładowym wywołaniem).
// - wyświetl nazwę użytkownika (name)
// - wyświetl liczbę śledzących użytkownika (followers) - tylko jeżeli użyto odpowiedniego parametru przy uruchomieniu aplikacji
// - wyświetl liczbę repozytoriów
// - wyświetl nazwy repozytoriów (name)
// - wyświetl opis pogody (weather.main, weather.description) w lokalizacji użytkownika (location - zwraca GitHub w danych użytkownika)
// - żądania do API wysyłaj asynchronicznie
// - pamiętaj o obsłudze błędów
// - podziel rozwiązanie na moduły
// ----------------------------------------------------------

// Instalacja zależności:
//   npm install

// Przykłady uruchomienia:
// -bez liczby śledzących
//   node app.js --userId=octocat 

// -z liczbą śledzących
//   node app.js --userId=octocat --showFollowers


const yargs = require("yargs");
const getUser = require('./user');
const getRepos = require('./repos');
const getWeather = require('./weather');

const argv = yargs
  .option("userId", {
    describe: "User ID on github",
    demandOption: true,
    requiresArg: true
  })
  .option("showFollowers", {
    describe: "Shows the number of followers",
    nargs: 0
  })
  .strict(true)
  .help()
  .hide('help')
  .hide('version')
  .argv;

if (!argv.userId && argv.userId !== 0) {
  console.log("The argument 'userId' has no value");
  process.exit(1);
}

if (typeof argv.userId !== "string" && typeof argv.userId !== "number") {
  console.log("The argument 'userId' is not of type 'string' or 'number'");
  process.exit(1);
}

let userData;

getUser(argv.userId)
  .then(data => {
    if (!data) {
      return getRepos(argv.userId);
    }

    if (data?.name == null) {
      console.log("No username");
    } else {
      console.log("Username: " + data.name);
    }

    if (argv.showFollowers === true) {
      if (data?.followers) {
        console.log("Followers: " + data.followers);
      } else {
        console.log("No followers");
      }
    }

    userData = data;

    return getRepos(argv.userId);
  })
  .then(reposData => {
    if (reposData) {
      if (reposData?.length) {
        console.log("Repositories: " + reposData.length);
        console.log("Repositories names:");
        reposData.forEach(repo => console.log(` - ${repo.name}`));
      } else {
        console.log("No repositories");
      }
    }

    if (!userData) {
      console.log("No weather information due to problems with reading user data");
      process.exit(1);
    } else if (userData?.location == null) {
      console.log("No user location to display weather information");
      process.exit(1);
    } else {
      return getWeather(userData.location.trim())
    }
  })
  .then((weatherData) => {
    if (!weatherData) {
      console.log("Weather checked for location: " + userData.location);
      process.exit(1);
    }

    console.log("Weather in the user location - " + userData.location + ": ");

    if (weatherData?.weather[0]?.main) {
      console.log(" - type: " + weatherData.weather[0].main);
    } else {
      console.log(" - no type");
    }

    if (weatherData?.weather[0]?.description) {
      console.log(" - description: " + weatherData.weather[0].description);
    } else {
      console.log(" - no description");
    }
  })
  .catch(error => {
    console.log("Error - " + error.message);
  })
