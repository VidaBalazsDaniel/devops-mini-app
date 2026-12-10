export function createTaskStore(initialTasks = []) {
  const tasks = initialTasks.map((task) => ({ ...task }));

  function list(filter = "all") {
    if (filter === "active") {
      return tasks.filter((task) => !task.completed);
    }

    if (filter === "completed") {
      return tasks.filter((task) => task.completed);
    }

    return [...tasks];
  }

  function add(title) {
    const normalizedTitle = title.trim();

    if (!normalizedTitle) {
      throw new Error("A feladat neve nem lehet üres.");
    }

    const task = {
      id: crypto.randomUUID(),
      title: normalizedTitle,
      completed: false,
    };

    tasks.push(task);
    return { ...task };
  }

  function toggle(id) {
    const task = tasks.find((candidate) => candidate.id === id);

    if (!task) {
      throw new Error("A feladat nem található.");
    }

    task.completed = !task.completed;
    return { ...task };
  }

  function remove(id) {
    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) {
      throw new Error("A feladat nem található.");
    }

    return tasks.splice(index, 1)[0];
  }

  return { add, list, remove, toggle };
}
