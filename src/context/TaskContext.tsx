// context/TaskContext.tsx
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type Task, type NewTask, type TaskStatus } from "../interfaces/task";
import { getTasks, createTask, deleteTask, updateTaskStatus } from "../services/taskService";

// Definimos qué va a exponer nuestro contexto
interface TaskContextType {
  tasks: Task[];
  isLoading: boolean;
  addTask: (task: NewTask) => Promise<void>;
  removeTask: (id: string) => Promise<void>;
  changeStatus: (id: string, status: TaskStatus) => Promise<void>;
}

// 1. Crear el contexto (inicialmente undefined)
const TaskContext = createContext<TaskContextType | undefined>(undefined);

// 2. Crear el Provider
export const TaskProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Cargar tareas al inicio
  useEffect(() => {
    getTasks()
      .then((data) => setTasks(data))
      .catch((err) => console.error(err))
      .finally(() => setIsLoading(false));
  }, []);

  const addTask = async (newTask: NewTask) => {
    // Llamamos a la API
    const createdTask = await createTask(newTask);
    // Si sale bien, actualizamos el estado local añadiendo la nueva al final
    setTasks((prev) => [...prev, createdTask]);
  };

  const removeTask = async (id: string) => {
    await deleteTask(id);
    // Filtramos la lista local para quitar la borrada
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const changeStatus = async (id: string, status: TaskStatus) => {
    const updatedTask = await updateTaskStatus(id, status);
    // Mapeamos para reemplazar solo la tarea que cambió
    setTasks((prev) => prev.map((t) => (t.id === id ? updatedTask : t)));
  };

  return (
    <TaskContext.Provider value={{ tasks, isLoading, addTask, removeTask, changeStatus }}>
      {children}
    </TaskContext.Provider>
  );
};

// 3. Custom Hook para facilitar el consumo
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks debe usarse dentro de un TaskProvider");
  return context;
};