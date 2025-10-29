import readline from "node:readline";

let tasks = [
  { id: 1, title: "Study JavaScript", completed: false },
  { id: 2, title: "Wash dishes", completed: true },
];

function displayTasks() {
  console.clear();
  console.log("┌────────────────────────────────────────┐");
  console.log("│            🧭 Task Manager             │");
  console.log("│                                        │");
  tasks.forEach((task) => {
    const mark = task.completed ? "✅" : "❌";
    console.log(`│  ${task.id}. ${task.title} ${mark}`);
  });
  console.log("│                                        │");
  console.log("│ Commands:                              │");
  console.log("│   a - Add Task                         │");
  console.log("│   d - Delete Task                      │");
  console.log("│   t - Toggle Complete                  │");
  console.log("│   q - Quit                             │");
  console.log("└────────────────────────────────────────┘");
}

// Create readline interface for keyboard input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function promptCommand() {
  rl.question("\nEnter command: ", (cmd) => {
    switch (cmd.trim()) {
      case "a":
        rl.question("Enter new task: ", (title) => {
          tasks.push({ id: tasks.length + 1, title, completed: false });
          displayTasks();
          promptCommand();
        });
        break;

      case "d":
        rl.question("Enter task ID to delete: ", (id) => {
          const index = tasks.findIndex((t) => t.id === Number(id));
          if (index >= 0) tasks.splice(index, 1);
          displayTasks();
          promptCommand();
        });
        break;

      case "t":
        rl.question("Enter task ID to toggle: ", (id) => {
          const task = tasks.find((t) => t.id === Number(id));
          if (task) task.completed = !task.completed;
          displayTasks();
          promptCommand();
        });
        break;

      case "q":
        console.log("\nGoodbye! 👋");
        rl.close();
        break;

      default:
        console.log("Invalid command. Try again.");
        promptCommand();
        break;
    }
  });
}

displayTasks();
promptCommand();
