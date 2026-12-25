import TodoItem from "./TodoItem";

const TodoList=({todos,onToggle,onDelete,onDoubleClick,changePriority,sortTasks})=>{
    
    return(
        <>
            <button onClick={sortTasks}>Active Tasks Up ↑</button>
            {todos.map((t)=>(
                <TodoItem key={t.id} todo={t} onToggle={onToggle} onDelete={onDelete} onDoubleClick={onDoubleClick} changePriority={changePriority}/>
            ))}
        </>
    )
}
export default TodoList;