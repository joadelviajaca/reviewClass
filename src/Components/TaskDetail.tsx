import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getTaskById } from "../services/taskService";
import { type Task } from "../interfaces/task";
import { useTasks } from "../context/TaskContext"; // Opcional: Para usar acciones globales

export default function TaskDetail() {
  const { id } = useParams<{ id: string }>(); // 1. Recuperar ID
  const navigate = useNavigate();
  
  // Estado local para esta vista
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Si quieres permitir borrar o editar desde aquí, traemos funciones del contexto
  const { changeStatus, removeTask } = useTasks();

  useEffect(() => {
    if (id) {
      setLoading(true);
      getTaskById(id)
        .then((data) => {
          setTask(data);
          setError("");
        })
        .catch((err) => {
          console.error(err);
          setError("La tarea no existe o hubo un error de conexión.");
        })
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (task && window.confirm("¿Seguro que quieres borrar esta tarea?")) {
      await removeTask(task.id);
      navigate("/"); // Volver al dashboard tras borrar
    }
  };

  // Renderizado condicional
  if (loading) return <div style={{ padding: 20 }}>Cargando detalle...</div>;
  if (error) return <div style={{ padding: 20, color: "red" }}>{error} <br/> <Link to="/">Volver</Link></div>;
  if (!task) return null;

  // Helper para colores según prioridad (detalle visual extra)
  const priorityColor = {
    low: "green",
    medium: "orange",
    high: "red"
  };

  return (
    <div style={{ maxWidth: 600, margin: "20px auto", border: "1px solid #ccc", padding: 20, borderRadius: 8 }}>
      <button onClick={() => navigate(-1)} style={{ marginBottom: 20 }}>
        ← Volver
      </button>

      <h1 style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {task.title}
        <span style={{ fontSize: "0.5em", background: "#eee", padding: 5, borderRadius: 4 }}>
          ID: {task.id}
        </span>
      </h1>

      <div style={{ marginBottom: 20 }}>
        <strong>Prioridad: </strong> 
        <span style={{ color: priorityColor[task.priority], fontWeight: "bold", textTransform: "uppercase" }}>
          {task.priority}
        </span>
      </div>

      <div style={{ background: "#f9f9f9", padding: 15, borderRadius: 5, marginBottom: 20 }}>
        <h3>Descripción</h3>
        <p>{task.description}</p>
      </div>

      <div style={{ borderTop: "1px solid #eee", paddingTop: 20 }}>
        <h3>Acciones</h3>
        <div style={{ display: "flex", gap: 10 }}>
          {/* Botón para cambiar estado directamente desde el detalle */}
          {task.status !== "completed" && (
            <button 
              onClick={() => {
                changeStatus(task.id, "completed");
                setTask({ ...task, status: "completed" }); // Actualizamos vista local
              }}
              style={{ background: "#27ae60", color: "white", padding: "10px", border: "none", cursor: "pointer" }}
            >
              Marcar como Completada
            </button>
          )}

          <button 
            onClick={handleDelete}
            style={{ background: "#e74c3c", color: "white", padding: "10px", border: "none", cursor: "pointer" }}
          >
            Eliminar Tarea
          </button>
        </div>
      </div>
    </div>
  );
}