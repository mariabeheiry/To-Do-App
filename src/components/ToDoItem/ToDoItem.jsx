export default function ToDoItem({ todo, onDelete, isCompleted }) {
    return (
        <div>
            <li style={{display: "flex", justifyContent: "space-between", padding: "10px", alignItems: "center"}}>
                <span style={{color:"#040435", fontWeight: "bold"}}>{todo.text}</span>
                <div>
                    <button onClick={() => onDelete(todo.id)} style={{marginLeft: "10px", border:"none", borderRadius:"5px", padding: "4px 6px", color: "white", backgroundColor: "#040435"}}>Delete</button>
                    <button onClick={() => isCompleted(todo.id)} style={{marginLeft: "10px", border:"none", borderRadius:"5px", padding: "4px 6px", color: "white", backgroundColor: "#040435"}}>{todo.completed ? "Undo" : "Done"}</button>
                </div>
            </li>
        </div>
    )
}