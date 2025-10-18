import { useState, useEffect } from "react";

export function TodoList() {
    const [tasks, setTasks] = useState([]);

    useEffect();

    return (
        <>
            <h1>Minhas tarefas</h1>
            <ul>
                {tasks.map( (task) => <li key={task.id}>{task.title}</li> )}
            </ul>
        </>
    );
}