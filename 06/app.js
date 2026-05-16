// Napisz aplikację pozwalającą na przechowywanie w pliku listy zadań do wykonania (klasyczna lista TODO). Aplikacja powinna pozwalać na dodanie do listy nowego zadania, jak również wyświetlić zawartość całej listy. Przy uruchomieniu bez parametrów aplikacja powinna informować o możliwych parametrach wywołania.
// - zapis/odczyt wykonuj asynchronicznie
// - pamiętaj o obsłudze błędów
// - poinformuj użytkownika o poprawności wykonanych operacji
// - wydziel odczyt i zapis informacji do osobnych modułów
// ----------------------------------------------------------------------------------------

// Instalalacja zależności:
//   npm install

// Przykłady uruchomienia:
//   node app.js add zadanie
//   node app.js add "napisac program na zaliczenie z NodeJS"
//   node app.js list


const yargs = require("yargs");
const saveTask = require("./save");
const readTasks = require("./read");

const fileName = "todo.json";

yargs.command("add <task>", "Adds a new task to the list", (yargs) => {
  yargs.positional("task", {
    describe: "The task to do of type 'string'"
  })
}, (argv) => {
  if (typeof argv.task !== "string") {
    console.log("The argument is not of type 'string'")
    return
  } else if (argv.task.trim().length === 0) {
    console.log("No task to add")
    return
  }

  readTasks(fileName)
    .then(tasks => {
      if (Array.isArray(tasks) && tasks.includes(argv.task)) {
        console.log("The task already exists")
      } else {
        tasks.push(argv.task);
        saveTask(fileName, tasks);
      }
    })
    .catch(() => {
      saveTask(fileName, [argv.task]);
    })
})
  .command("list", "Displays a list of tasks to do", {}, () => {
    readTasks(fileName)
      .then(tasks => {
        if (Array.isArray(tasks) && tasks?.length) {
          tasks.forEach(task => {
            console.log(task);
          })
          console.log("\nFile read. Number of tasks in the file: " + tasks.length);
        } else {
          console.log(`The file '${fileName}' has been modified or existed before the application was launched`);
        }
      })
      .catch((error) => {
        console.log("Failed to read file - " + error.message);
      })
  })
  .demandCommand()
  .strict(true)
  .help()
  .hide('help')
  .hide('version')
  .argv