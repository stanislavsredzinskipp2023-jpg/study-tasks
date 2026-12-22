// Бізнес-логіка списку завдань (чисті функції — зручно тестувати в ЛР2)

export function createTask(title) {
  return { id: crypto.randomUUID(), title: title.trim(), done: false };
}

export function addTask(tasks, title) {
  const clean = title.trim();
  if (!clean) return tasks;
  return [...tasks, createTask(clean)];
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function countActive(tasks) {
  return tasks.filter((task) => !task.done).length;
}
