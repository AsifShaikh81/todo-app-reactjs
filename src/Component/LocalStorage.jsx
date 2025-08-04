const todoKey = "reactTodo";

export function getLocalStorageData() {
  const rawTodo = localStorage.getItem(todoKey);
  
  // If rawTodo is null, empty, or literally the string "undefined", return empty array
  if (!rawTodo || rawTodo === "undefined") return [];

  try {
    return JSON.parse(rawTodo); // converting string to array
  } catch (err) {
    console.error("Error parsing todo data from localStorage:", err);
    return []; // fallback if parsing fails
  }
}

export function setLocalStorageData(tsk) {
  // Only set if tsk is not undefinedb
  if (tsk !== undefined) {
    localStorage.setItem(todoKey, JSON.stringify(tsk));
  }
}
