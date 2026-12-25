const TodoItem=({todo,onToggle,onDelete,onDoubleClick,changePriority})=>{
    return(
        <div className="item" onDoubleClick={()=>onDoubleClick(todo)}>
            <span className="point" style={{color: todo.priority ==="low" ? "orange" :todo.priority ==="medium"? "blue" : "red"}}>⬮</span>
            <input type="checkbox" onChange={()=>onToggle(todo.id)} checked={todo.done} style={{accentColor:"green",marginRight:"10px",cursor:"pointer"}}/>
            
            {
                todo.done ===true? <span style={{textDecoration:"line-through",textDecorationColor:"gray",color:"gray"}}>{todo.title}</span>:<span>{todo.title}</span>
            }
            <select value={todo.priority} onChange={(e) =>
                changePriority(todo.id,e.target.value)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
            <i onClick={()=>onDelete(todo.id)} title="Delete">❌</i>
        </div>
    )
}
export default TodoItem;