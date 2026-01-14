import { useState } from "react";
import { useTasks } from "../context/TaskContext";
import type { TaskStatus } from "../interfaces/task";
import { Link } from "react-router-dom";
// Importaciones de React Bootstrap
import { 
    Container, 
    Row, 
    Col, 
    Card, 
    Button, 
    ButtonGroup, 
    Form, 
    Badge, 
    Spinner,
    Alert 
} from "react-bootstrap";

export default function Dashboard() {
    const { tasks, removeTask, changeStatus, isLoading } = useTasks();
    const [filter, setFilter] = useState<"all" | TaskStatus>("all");

    // Helper para asignar colores según la prioridad
    const getPriorityVariant = (priority: string) => {
        switch (priority) {
            case "high": return "danger";
            case "medium": return "warning";
            case "low": return "success";
            default: return "secondary";
        }
    };

    // Pantalla de carga mejorada
    if (isLoading) return (
        <Container className="text-center mt-5">
            <Spinner animation="border" role="status" variant="primary">
                <span className="visually-hidden">Cargando tareas...</span>
            </Spinner>
        </Container>
    );

    // Lógica de filtrado
    const filteredTasks = tasks.filter((t) =>
        filter === "all" ? true : t.status === filter
    );

    return (
        <Container className="py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="h2 mb-0">Mis Tareas</h1>
                <Link to="/add">
                     <Button variant="primary">+ Nueva Tarea</Button>
                </Link>
            </div>

            {/* Filtros con ButtonGroup */}
            <div className="mb-4 d-flex justify-content-center">
                <ButtonGroup aria-label="Filtros de tareas">
                    <Button 
                        variant={filter === "all" ? "primary" : "outline-primary"} 
                        onClick={() => setFilter("all")}
                    >
                        Todas
                    </Button>
                    <Button 
                        variant={filter === "pending" ? "primary" : "outline-primary"} 
                        onClick={() => setFilter("pending")}
                    >
                        Pendientes
                    </Button>
                    <Button 
                        variant={filter === "completed" ? "primary" : "outline-primary"} 
                        onClick={() => setFilter("completed")}
                    >
                        Completadas
                    </Button>
                </ButtonGroup>
            </div>

            {/* Mensaje si no hay tareas */}
            {filteredTasks.length === 0 && (
                <Alert variant="info" className="text-center">
                    No hay tareas para mostrar en esta categoría.
                </Alert>
            )}

            {/* Grid de Tarjetas */}
            <Row xs={1} md={2} lg={3} className="g-4">
                {filteredTasks.map((task) => (
                    <Col key={task.id}>
                        <Card className="h-100 shadow-sm hover-shadow">
                            <Card.Body>
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <Card.Title as="h5">
                                        <Link 
                                            to={`/task/${task.id}`} 
                                            className="text-decoration-none text-dark fw-bold"
                                        >
                                            {task.title}
                                        </Link>
                                    </Card.Title>
                                    <Badge bg={getPriorityVariant(task.priority)}>
                                        {task.priority}
                                    </Badge>
                                </div>
                                
                                <Card.Text className="text-muted small">
                                    {task.description.length > 100 
                                        ? task.description.substring(0, 100) + "..." 
                                        : task.description}
                                </Card.Text>
                            </Card.Body>

                            <Card.Footer className="bg-white border-top-0">
                                <div className="d-flex gap-2 align-items-center">
                                    <Form.Select
                                        size="sm"
                                        value={task.status}
                                        onChange={(e) => changeStatus(task.id, e.target.value as TaskStatus)}
                                        className={task.status === "completed" ? "border-success text-success" : ""}
                                    >
                                        <option value="pending">⏳ Pendiente</option>
                                        <option value="in-progress">🚧 En Progreso</option>
                                        <option value="completed">✅ Completada</option>
                                    </Form.Select>

                                    <Button 
                                        variant="outline-danger" 
                                        size="sm" 
                                        onClick={() => {
                                            if(window.confirm("¿Borrar tarea?")) removeTask(task.id);
                                        }}
                                    >
                                        <i className="bi bi-trash"></i> Eliminar
                                    </Button>
                                </div>
                            </Card.Footer>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}