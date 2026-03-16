import { useState } from "react";
import ToDoItem from "../ToDoItem/ToDoItem";
export default function ToDoList() {

    const [todos, setTodos] = useState([
        { id: 1, text: "Buy groceries", completed: false },
        { id: 2, text: "Walk the dog", completed: false },
        { id: 3, text: "Read a book", completed: false }
    ]);

    const handleDelete = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    }

    const isCompleted = (id) => {
        setTodos(todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        }));
    }

    return (
        <div style={{minHeight: "400px", padding: "20px", textAlign: "center"}}>
            <ul style={{listStyleType: "none", padding: 0}}>
                {todos.map(todo => (
                    <ToDoItem key={todo.id} todo={todo} onDelete={handleDelete} isCompleted={isCompleted} />
                ))}

            </ul>
        </div>
    )
}