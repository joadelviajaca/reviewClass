import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import { type TaskStatus } from "../interfaces/task";

export default function Dashboard() {
  const { tasks, removeTask, changeStatus, isLoading } = useTasks();
  const [filter, setFilter] = useState<"all" | TaskStatus>("all");

  if (isLoading) return <p>Cargando tareas...</p>;

  // Lógica de filtrado en cliente
  const filteredTasks = tasks.filter((t) => 
    filter === "all" ? true : t.status === filter
  );

  return (
    <div>
      <h1>Mis Tareas</h1>
      
      {/* Filtros */}
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setFilter("all")}>Todas</button>
        <button onClick={() => setFilter("pending")}>Pendientes</button>
        <button onClick={() => setFilter("completed")}>Completadas</button>
      </div>

      {/* Lista */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTasks.map((task) => (
          <li key={task.id} style={{ border: "1px solid #ddd", padding: 10, marginBottom: 10, borderRadius: 5 }}>
            <h3>{task.title} <small>({task.priority})</small></h3>
            <p>{task.description}</p>
            
            <div style={{ display: "flex", gap: 10 }}>
              {/* Select para cambiar estado */}
              <select 
                value={task.status} 
                onChange={(e) => changeStatus(task.id, e.target.value as TaskStatus)}
              >
                <option value="pending">Pendiente</option>
                <option value="in-progress">En Progreso</option>
                <option value="completed">Completada</option>
              </select>

              <button onClick={() => removeTask(task.id)} style={{ color: "red" }}>
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}