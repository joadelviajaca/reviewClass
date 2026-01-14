import type { NewTask, Task, TaskStatus } from '../interfaces/task';
const BaseURL = 'http://localhost:3000/tasks';

function getTasks(): Promise<Task[]> {
    return fetch(BaseURL).then(response => response.json())
}

const createTask = (task: NewTask): Promise<Task> => {
    return fetch(BaseURL, { method: 'POST', body: JSON.stringify(task), headers: { "content-type": "application/json" } }).then(response => response.json())
}

const deleteTask = async (id: string): Promise<void> => {
    const response = await fetch(`${BaseURL}/${id}`, { method: 'DELETE' });
    return response.json();
}

const updateTaskStatus = async (id: string, newStatus: TaskStatus): Promise<Task> => {
    const response = await fetch(`${BaseURL}/${id}`, { method: 'PATCH', body: JSON.stringify({ status: newStatus }), headers: { 'content-type': 'application/json' } })
    return response.json();
}

const getTaskById = async (id: string): Promise<Task> => {
  const response = await fetch(`${BaseURL}/${id}`);
  if (!response.ok) throw new Error("Tarea no encontrada");
  return response.json();
};

export { getTasks, createTask, deleteTask, updateTaskStatus, getTaskById }