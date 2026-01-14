import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import { useState, type FormEvent } from "react";
import type { TaskPriority } from "../interfaces/task";
// Importaciones de React Bootstrap
import { 
    Container, 
    Card, 
    Form, 
    Button, 
    Spinner, 
    Stack 
} from "react-bootstrap";

export default function AddTask() {
    const { addTask } = useTasks();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<TaskPriority>("medium");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        await addTask({
            title,
            description,
            priority,
            status: "pending"
        });

        setIsSubmitting(false);
        navigate("/");
    };

    return (
        <Container className="py-5">
            <Card className="shadow-sm mx-auto" style={{ maxWidth: "600px" }}>
                <Card.Header className="bg-white border-bottom-0 pt-4 px-4">
                    <h2 className="h4 mb-0 text-primary">Crear Nueva Tarea</h2>
                </Card.Header>
                
                <Card.Body className="p-4">
                    <Form onSubmit={handleSubmit}>
                        {/* TÍTULO */}
                        <Form.Group className="mb-3" controlId="formTitle">
                            <Form.Label>Título</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ej: Aprender React Context"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                isInvalid={title.length > 0 && title.length < 3}
                                required
                            />
                            {title.length > 0 && title.length < 3 && (
                                <Form.Control.Feedback type="invalid">
                                    El título debe tener al menos 3 caracteres.
                                </Form.Control.Feedback>
                            )}
                        </Form.Group>

                        {/* DESCRIPCIÓN */}
                        <Form.Group className="mb-3" controlId="formDescription">
                            <Form.Label>Descripción</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={4}
                                placeholder="Detalles de la tarea..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </Form.Group>

                        {/* PRIORIDAD */}
                        <Form.Group className="mb-4" controlId="formPriority">
                            <Form.Label>Prioridad</Form.Label>
                            <Form.Select 
                                value={priority} 
                                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                            >
                                <option value="low">🟢 Baja</option>
                                <option value="medium">🟠 Media</option>
                                <option value="high">🔴 Alta</option>
                            </Form.Select>
                        </Form.Group>

                        {/* BOTONES DE ACCIÓN */}
                        <Stack direction="horizontal" gap={2} className="justify-content-end">
                            <Button 
                                variant="outline-secondary" 
                                onClick={() => navigate("/")}
                                disabled={isSubmitting}
                            >
                                Cancelar
                            </Button>

                            <Button 
                                type="submit" 
                                variant="primary"
                                disabled={title.length < 3 || isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Spinner
                                            as="span"
                                            animation="border"
                                            size="sm"
                                            role="status"
                                            aria-hidden="true"
                                            className="me-2"
                                        />
                                        Guardando...
                                    </>
                                ) : (
                                    "Guardar Tarea"
                                )}
                            </Button>
                        </Stack>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
}