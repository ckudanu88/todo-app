import boxen from "boxen";
import chalk from "chalk";
import readlineSync from "readline-sync";

interface Task {
  name: string;
  completed: boolean;
}

let tasks: Task[] = [
  { name: "coding", completed: true },
  { name: "java", completed: false },
  { name: "python", completed: false },
];

let selected = 0;

// 🖼 Display tasks in a bordered box
function showTasks() {
  console.clear();
  console.log(chalk.cyanBright.bold("🧭 Task Manager"));

  if (tasks.length === 0) {
    console.log(
      boxen(chalk.red("No tasks available! Press 'a' to add one."), {
        borderColor: "red",
        padding: 1,
        borderStyle: "round",
      })
    );
  } else {
    const display = tasks
      .map((t, i) => {
        const pointer = i === selected ? chalk.yellow(">") : " ";
        const checkbox = t.completed
          ? chalk.green("[✔]")
          : chalk.gray("[ ]");
        const name = t.completed
          ? chalk.strikethrough(t.name)
          : chalk.white(t.name);
        return `${pointer} ${checkbox} ${name}`;
      })
      .join("\n");

    console.log(
      boxen(display, {
        borderColor: "cyan",
        padding: 1,
        borderStyle: "round",
      })
    );
  }

  console.log(
    chalk.dim(
      "\n↑/↓ = Move | a = Add | d = Delete | t = Toggle Complete | q = Quit"
    )
  );
}

// 🧠 Main interactive loop
function run() {
  showTasks();
  while (true) {
    const key = readlineSync.keyIn("", { hideEchoBack: true, mask: "" });

    switch (key) {
      case "\u001b[A": // ↑ arrow
        selected = (selected - 1 + tasks.length) % tasks.length;
        break;
      case "\u001b[B": // ↓ arrow
        selected = (selected + 1) % tasks.length;
        break;
      case "a":
        const newTask = readlineSync.question("Enter new task: ");
        if (newTask.trim()) tasks.push({ name: newTask, completed: false });
        else console.log(chalk.red("⚠️ Task cannot be empty!"));
        break;
      case "d":
        if (tasks.length > 0) tasks.splice(selected, 1);
        selected = Math.max(0, selected - 1);
        break;
      case "t":
        if (tasks.length > 0)
          tasks[selected].completed = !tasks[selected].completed;
        break;
      case "q":
        console.log(chalk.green("\n👋 Exiting Task Manager..."));
        return;
    }
    showTasks();
  }
}

run();
