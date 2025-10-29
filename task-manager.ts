const tasks = [
  { id: 1, title: "Study JavaScript", completed: false },
  { id: 2, title: "Wash dishes", completed: true },
];

function displayTasks() {
  console.clear();
  console.log("┌───────────────────────────────┐");
  console.log("│       🧭 Task Manager         │");
  console.log("│                               │");
  tasks.forEach((task) => {
    const mark = task.completed ? "✅" : "❌";
    console.log(`│  ${task.id}. ${task.title} ${mark}`);
  });
  console.log("│                               │");
  console.log("└───────────────────────────────┘");
}

displayTasks();
