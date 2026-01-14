export interface Task {
    id:          string;
    title:       string;
    description: string;
    priority:    TaskPriority;
    status:      TaskStatus;
}

export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';

export type NewTask =  Omit<Task,'id'>;